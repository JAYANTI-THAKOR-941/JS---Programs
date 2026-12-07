# ACL Security Policy
## Enterprise Network Infrastructure & Security Lab

---

## ACL Design Principles

1. **Placement:** Extended ACLs are placed as close to the **source** as possible (inbound on source VLAN sub-interface)
2. **Standard ACLs** are placed close to the **destination** (used for SSH management control)
3. **Implicit Deny:** All Cisco IOS ACLs end with an implicit `deny any any`. Document this for every ACL.
4. **Rule Order:** Rules are evaluated top-to-bottom; first match wins. More specific rules MUST precede general rules.
5. **Logging:** `log` keyword added to deny rules for audit visibility

---

## Security Policy Matrix

| Source VLAN    | Destination        | Permitted? | Mechanism          |
|----------------|--------------------|------------|--------------------|
| IT (10)        | Any                | ✅ Yes     | IT_INBOUND ACL     |
| HR (20)        | Finance (30)       | ❌ No      | HR_INBOUND ACL     |
| HR (20)        | Servers (40)       | ✅ Yes     | HR_INBOUND ACL     |
| HR (20)        | Internet           | ✅ Yes     | NAT + HR_INBOUND   |
| Finance (30)   | HR (20)            | ❌ No      | FINANCE_INBOUND    |
| Finance (30)   | Guest (60)         | ❌ No      | FINANCE_INBOUND    |
| Finance (30)   | Servers (40)       | ✅ Yes     | FINANCE_INBOUND    |
| Finance (30)   | MGMT (50)          | ✅ Yes     | FINANCE_INBOUND    |
| Finance (30)   | Internet           | ❌ No      | FINANCE_INBOUND    |
| Guest (60)     | Any RFC1918        | ❌ No      | GUEST_INBOUND      |
| Guest (60)     | Internet (post-NAT)| ✅ Yes     | GUEST_INBOUND + NAT|
| Any            | SSH to devices     | ❌ default | SSH_MGMT_ACCESS    |
| MGMT (50)      | SSH to devices     | ✅ Yes     | SSH_MGMT_ACCESS    |
| IT (10)        | SSH to devices     | ✅ Yes     | SSH_MGMT_ACCESS    |

---

## ACL Configurations (Detailed)

### 1. IT_INBOUND — Applied inbound on Gi0/0/1.10

```
ip access-list extended IT_INBOUND
 remark *** IT DEPARTMENT — FULL ACCESS ***
 permit ip 192.168.10.0 0.0.0.255 any
 ! implicit deny all
```

**Purpose:** IT administrators require unrestricted access for management purposes.  
**Implicit deny:** Anything not from 192.168.10.0/24 sourced traffic hitting this interface is denied.

---

### 2. HR_INBOUND — Applied inbound on Gi0/0/1.20

```
ip access-list extended HR_INBOUND
 remark *** HR DEPARTMENT — BLOCKED FROM FINANCE ***
 deny   ip 192.168.20.0 0.0.0.255 192.168.30.0 0.0.0.255
 permit ip 192.168.20.0 0.0.0.255 any
 ! implicit deny all
```

**Rule 1:** Deny HR → Finance.  
**Rule 2:** Permit HR → everything else (servers, internet via NAT, branch).  
**Implicit deny:** No other traffic passes.

---

### 3. FINANCE_INBOUND — Applied inbound on Gi0/0/1.30

```
ip access-list extended FINANCE_INBOUND
 remark *** FINANCE DEPARTMENT — RESTRICTED ACCESS ***
 deny   ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
 deny   ip 192.168.30.0 0.0.0.255 192.168.60.0 0.0.0.255
 permit ip 192.168.30.0 0.0.0.255 192.168.40.0 0.0.0.255
 permit ip 192.168.30.0 0.0.0.255 192.168.50.0 0.0.0.255
 deny   ip 192.168.30.0 0.0.0.255 any
 ! implicit deny all
```

**Rule 1:** Deny Finance → HR.  
**Rule 2:** Deny Finance → Guest.  
**Rule 3:** Permit Finance → Server Farm only.  
**Rule 4:** Permit Finance → Management VLAN.  
**Rule 5:** Deny everything else from Finance (including internet).  
**Rationale:** Finance data is sensitive; internet access controlled to prevent exfiltration.

---

### 4. GUEST_INBOUND — Applied inbound on Gi0/0/1.60

```
ip access-list extended GUEST_INBOUND
 remark *** GUEST NETWORK — INTERNET ONLY ***
 deny   ip 192.168.60.0 0.0.0.255 10.0.0.0 0.255.255.255
 deny   ip 192.168.60.0 0.0.0.255 172.16.0.0 0.15.255.255
 deny   ip 192.168.60.0 0.0.0.255 192.168.0.0 0.0.255.255
 permit ip 192.168.60.0 0.0.0.255 any
 ! implicit deny all
```

**Rules 1–3:** Block all three RFC 1918 private ranges (10/8, 172.16/12, 192.168/16).  
**Rule 4:** Permit to any public destination (post-NAT reaches internet simulation).  
**Important:** This does NOT implement a real internet firewall. Packet Tracer simulates internet access.

---

### 5. SSH_MGMT_ACCESS — Standard ACL Applied to VTY Lines

```
ip access-list standard SSH_MGMT_ACCESS
 remark *** ONLY MGMT VLAN CAN SSH TO DEVICES ***
 permit 192.168.50.0 0.0.0.255
 permit 192.168.10.0 0.0.0.255
 deny   any log
```

Applied to every device:
```
line vty 0 4
 access-class SSH_MGMT_ACCESS in
exit
```

**Permit 1:** Management VLAN (net-ops team)  
**Permit 2:** IT VLAN (senior IT admins)  
**Deny + log:** Everything else; creates a syslog audit trail

---

### 6. NAT_INSIDE_SOURCES — Standard ACL for NAT

```
ip access-list standard NAT_INSIDE_SOURCES
 permit 192.168.10.0 0.0.0.255
 permit 192.168.20.0 0.0.0.255
 permit 192.168.30.0 0.0.0.255
 permit 192.168.40.0 0.0.0.255
 permit 192.168.50.0 0.0.0.255
 permit 192.168.60.0 0.0.0.255
```

Used by:
```
ip nat inside source list NAT_INSIDE_SOURCES interface GigabitEthernet0/0/0 overload
```

---

## ACL Verification Commands

```bash
# View all named ACLs
show ip access-lists

# View a specific ACL and hit counts
show ip access-lists IT_INBOUND
show ip access-lists GUEST_INBOUND

# Verify ACL applied to interface
show ip interface GigabitEthernet0/0/1.60

# View VTY access-class
show running-config | section line vty

# Clear hit counters for testing
clear ip access-list counters GUEST_INBOUND

# Verify NAT translations
show ip nat translations
show ip nat statistics
```

---

## ACL Troubleshooting Common Errors

| Error                         | Symptom                            | Fix                                        |
|-------------------------------|------------------------------------|--------------------------------------------|
| Incorrect wildcard mask       | Wrong hosts permitted/denied       | Recalculate: wildcard = 255.255.255.255 - subnet mask |
| Rules in wrong order          | Traffic permitted that should deny | Move deny rule above the permit rule       |
| ACL not applied to interface  | ACL exists but has no effect       | Add `ip access-group ACL_NAME in\|out`    |
| Permit any missing at end     | All traffic denied                 | Add explicit `permit ip any any` if needed |
| Wrong direction (in vs out)   | Policy not enforced                | Use `in` for source-closest placement      |
| Implicit deny blocking OSPF   | OSPF neighbor goes down            | Do NOT apply ACLs to OSPF-enabled interfaces without permitting 224.0.0.5/6 |
