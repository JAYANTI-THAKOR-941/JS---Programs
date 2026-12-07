# Troubleshooting Lab
## Enterprise Network Infrastructure & Security Lab
### 15 Realistic Fault Scenarios

---

## How to Use This Lab

Each scenario describes a **pre-introduced fault**. The student must:
1. Read the symptoms
2. Identify the likely cause using diagnostic commands
3. Apply the fix
4. Verify the fix worked

This simulates real-world network troubleshooting and CCNA exam scenarios.

---

## TS-001: Incorrect IP Address on Sub-interface

### Symptoms
- Users in VLAN 10 cannot access any other VLAN or the internet
- DHCP works (clients get 192.168.10.x addresses)
- `ping 192.168.10.1` from IT-PC-1 fails

### Diagnostic Commands
```
show ip interface brief
show running-config | section interface GigabitEthernet0/0/1.10
ping 192.168.10.1
```

### Root Cause
HQ-ROUTER Gi0/0/1.10 was configured with the wrong IP:
```
! WRONG — ip address 192.168.1.1 255.255.255.0
```

### Fix
```
interface GigabitEthernet0/0/1.10
 ip address 192.168.10.1 255.255.255.0
exit
```

### Verification
```
show ip interface GigabitEthernet0/0/1.10
ping 192.168.10.1
```
Expected: IP shows 192.168.10.1/24; pings succeed.

---

## TS-002: Wrong Subnet Mask — DHCP Pool

### Symptoms
- DHCP clients receive an IP, but cannot communicate outside their immediate subnet
- `show ip dhcp binding` shows correct IP assignments
- Pings to default gateway fail

### Diagnostic Commands
```
show ip dhcp pool VLAN10_IT
show running-config | section ip dhcp pool
```

### Root Cause
```
! WRONG — mask configured as /25 instead of /24
network 192.168.10.0 255.255.255.128
```
Clients receive a /25 mask; gateway 192.168.10.1 appears to be on a different network to clients with IPs above 192.168.10.127.

### Fix
```
no ip dhcp pool VLAN10_IT
ip dhcp pool VLAN10_IT
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.168.40.21
 domain-name it.entlab.local
 lease 1
exit
```

### Verification
```
show ip dhcp pool VLAN10_IT
! Force DHCP renewal on IT-PC-1 and verify mask = 255.255.255.0
```

---

## TS-003: Missing Default Gateway on PC

### Symptoms
- IT-PC-1 pings IT-PC-2 successfully (same VLAN)
- IT-PC-1 cannot ping HR-PC-1, Finance, or gateway
- `show ip interface` on router shows interface as Up/Up

### Diagnostic Commands
```
! On PC (Windows CMD)
ipconfig /all
ping 192.168.10.1      ! Gateway test
ping 192.168.20.1      ! Cross-VLAN test
```

### Root Cause
PC was statically configured without a default gateway (or DHCP was bypassed).

### Fix
On the PC in Packet Tracer:
- Desktop → IP Configuration → set Default Gateway to `192.168.10.1`

Or ensure DHCP is enabled on the PC (which delivers the gateway automatically).

### Verification
```
ipconfig /all         ! Shows gateway 192.168.10.1
ping 192.168.20.1     ! Should succeed after fix
```

---

## TS-004: Shutdown Interface — OSPF Neighbor Down

### Symptoms
- Branch PCs cannot reach HQ
- HQ users cannot reach Branch
- `show ip ospf neighbor` shows no neighbors on HQ-ROUTER

### Diagnostic Commands
```
show ip interface brief
show ip ospf neighbor
show interface GigabitEthernet0/0/2
```

### Root Cause
```
interface GigabitEthernet0/0/2
 shutdown             ! Interface accidentally shut down
```

### Fix
```
interface GigabitEthernet0/0/2
 no shutdown
exit
```

### Verification
```
show ip interface brief           ! Gi0/0/2 shows Up/Up
show ip ospf neighbor             ! 2.2.2.2 neighbor in FULL state
show ip route ospf                ! 192.168.70.x and 80.x present
```

---

## TS-005: Missing VLAN — VLAN Not in Database

### Symptoms
- All ports on VLAN 30 show as inactive
- Finance PCs cannot get IP or ping anything
- `show vlan brief` shows VLAN 30 not present

### Diagnostic Commands
```
show vlan brief
show interfaces FastEthernet0/6 switchport
```

### Root Cause
VLAN 30 was not created in the VLAN database before assigning ports to it.

### Fix
```
vlan 30
 name FINANCE_DEPARTMENT
exit
```

### Verification
```
show vlan brief          ! VLAN 30 shows active with assigned ports
```

---

## TS-006: Incorrect Trunk Configuration — Access Mode

### Symptoms
- IT, HR, Finance PCs on ACCESS-SW1 cannot communicate with each other
- PCs can only reach devices on the same physical switch
- HQ-CORE-SW shows no traffic to ACCESS-SW1

### Diagnostic Commands
```
show interfaces GigabitEthernet0/1 switchport    ! On HQ-CORE-SW
show interfaces FastEthernet0/23 switchport      ! On HQ-ACCESS-SW1
show interfaces trunk
```

### Root Cause
```
! WRONG — uplink configured as access port
interface FastEthernet0/23
 switchport mode access
 switchport access vlan 10     ! Only VLAN 10 passes
```

### Fix
```
interface range FastEthernet0/23 - 24
 switchport mode trunk
 switchport trunk native vlan 50
 switchport trunk allowed vlan 10,20,30,50,60
exit
```

### Verification
```
show interfaces trunk
! Fa0/23 and Fa0/24 should appear with VLANs 10,20,30,50,60 allowed and active
```

---

## TS-007: Native VLAN Mismatch

### Symptoms
- Inconsistent VLAN communication; some VLANs work, others don't
- Console messages: `%CDP-4-NATIVE_VLAN_MISMATCH`
- STP topology instability on affected VLANs

### Diagnostic Commands
```
show interfaces trunk
show interfaces GigabitEthernet0/1 trunk
```

### Root Cause
```
! HQ-CORE-SW has native VLAN 50
! HQ-ACCESS-SW1 has native VLAN 1 (default)
```
Untagged frames from VLAN 50 on one side arrive as VLAN 1 on the other.

### Fix
On HQ-ACCESS-SW1:
```
interface Port-channel 1
 switchport trunk native vlan 50
exit
interface range FastEthernet0/23 - 24
 switchport trunk native vlan 50
exit
```

### Verification
```
show interfaces trunk
! Both sides show Native VLAN 50
! CDP mismatch warning disappears
```

---

## TS-008: Missing DHCP Pool — No IP Addresses Assigned

### Symptoms
- VLAN 20 (HR) PCs show `169.254.x.x` APIPA addresses
- `show ip dhcp binding` shows no bindings for 192.168.20.x range

### Diagnostic Commands
```
show ip dhcp pool
show ip dhcp binding
show running-config | section dhcp
```

### Root Cause
The DHCP pool for VLAN 20 was never created on HQ-ROUTER.

### Fix
```
ip dhcp excluded-address 192.168.20.1 192.168.20.20

ip dhcp pool VLAN20_HR
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 192.168.40.21
 domain-name hr.entlab.local
 lease 1
exit
```

### Verification
```
show ip dhcp pool VLAN20_HR
! Force renewal on HR-PC-1; verify 192.168.20.x address received
```

---

## TS-009: Missing OSPF Network Advertisement

### Symptoms
- Branch router cannot reach 192.168.10.0/24 (IT VLAN)
- `show ip route` on BRANCH-ROUTER shows no route to 192.168.10.x

### Diagnostic Commands
```
show ip ospf
show ip ospf database
show running-config | section router ospf
```

### Root Cause
```
! IT subnet missing from OSPF network statement on HQ-ROUTER
router ospf 1
 network 192.168.20.0 0.0.0.255 area 0
 network 192.168.30.0 0.0.0.255 area 0
 ! 192.168.10.0/24 omitted!
```

### Fix
```
router ospf 1
 network 192.168.10.0 0.0.0.255 area 0
exit
```

### Verification
```
show ip route ospf              ! On BRANCH-ROUTER — O 192.168.10.0/24 via 10.10.10.1
ping 192.168.10.1               ! From BRANCH-ROUTER
```

---

## TS-010: Incorrect Wildcard Mask in OSPF

### Symptoms
- OSPF adjacency forms but some subnets not redistributed
- Some VLANs reachable from branch, others not

### Diagnostic Commands
```
show ip ospf database network
show running-config | section router ospf
```

### Root Cause
```
! Wrong wildcard — /32 instead of /24 (0.0.0.0 vs 0.0.0.255)
network 192.168.10.1 0.0.0.0 area 0   ! Only matches the router IP, not the subnet
```

### Fix
```
router ospf 1
 no network 192.168.10.1 0.0.0.0 area 0
 network 192.168.10.0 0.0.0.255 area 0
exit
```

### Verification
```
show ip ospf database
show ip route ospf         ! On BRANCH-ROUTER — correct subnet appears
```

---

## TS-011: Incorrect ACL Rule Order

### Symptoms
- FINANCE_INBOUND ACL is applied, but Finance PCs can still reach HR VLAN
- `show ip access-lists FINANCE_INBOUND` shows deny Finance→HR counter stays at 0

### Diagnostic Commands
```
show ip access-lists FINANCE_INBOUND
show running-config | section access-list
```

### Root Cause
```
! WRONG ORDER — permit any comes before the deny
ip access-list extended FINANCE_INBOUND
 permit ip 192.168.30.0 0.0.0.255 any   ! This matches first!
 deny   ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
```

### Fix
```
no ip access-list extended FINANCE_INBOUND

ip access-list extended FINANCE_INBOUND
 deny   ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
 deny   ip 192.168.30.0 0.0.0.255 192.168.60.0 0.0.0.255
 permit ip 192.168.30.0 0.0.0.255 192.168.40.0 0.0.0.255
 permit ip 192.168.30.0 0.0.0.255 192.168.50.0 0.0.0.255
 deny   ip 192.168.30.0 0.0.0.255 any
exit
```

### Verification
```
ping 192.168.20.21 source 192.168.30.1    ! Should fail
show ip access-lists FINANCE_INBOUND      ! Deny counter increments
```

---

## TS-012: Missing NAT Configuration — Internet Unreachable

### Symptoms
- Internal hosts can ping the HQ-ROUTER WAN IP (203.0.113.2)
- Internal hosts cannot ping ISP router (203.0.113.1) or beyond
- `show ip nat translations` shows empty table

### Diagnostic Commands
```
show ip nat translations
show ip nat statistics
show running-config | section nat
show running-config | section interface GigabitEthernet0/0/0
```

### Root Cause
`ip nat outside` was never applied to the WAN interface:
```
! Missing from Gi0/0/0
interface GigabitEthernet0/0/0
 ! ip nat outside NOT configured
```

### Fix
```
interface GigabitEthernet0/0/0
 ip nat outside
exit
```

### Verification
```
ping 203.0.113.1 source 192.168.10.1    ! Triggers NAT
show ip nat translations                 ! Shows active translation
```

---

## TS-013: Missing Default Route

### Symptoms
- Internal-to-internal traffic works
- No traffic can reach ISP or internet
- `show ip route` on HQ-ROUTER shows no `S*` default route

### Diagnostic Commands
```
show ip route
show running-config | section ip route
```

### Root Cause
Default route was never configured:
```
! Missing: ip route 0.0.0.0 0.0.0.0 203.0.113.1
```

### Fix
```
ip route 0.0.0.0 0.0.0.0 203.0.113.1
```

### Verification
```
show ip route         ! S* 0.0.0.0/0 via 203.0.113.1 appears
ping 203.0.113.1      ! HQ-ROUTER can reach ISP
```

---

## TS-014: Incorrect DNS Server Configuration

### Symptoms
- `ping 192.168.40.22` (by IP) works
- `ping www.entlab.local` (by name) fails — "Host not found"
- `ipconfig /all` shows wrong DNS server on client

### Diagnostic Commands
```
show ip dhcp pool VLAN10_IT        ! Check DNS server address
! On PC: ipconfig /all
```

### Root Cause
```
ip dhcp pool VLAN10_IT
 dns-server 8.8.8.8    ! External DNS — doesn't know internal names
```

### Fix
```
no ip dhcp pool VLAN10_IT
ip dhcp pool VLAN10_IT
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.168.40.21     ! Internal DNS server
 domain-name it.entlab.local
 lease 1
exit
```

Force DHCP renewal on clients:
```
! On PC: ipconfig /release → ipconfig /renew
```

### Verification
```
show ip dhcp pool VLAN10_IT       ! dns-server 192.168.40.21
ping www.entlab.local             ! Resolves and pings
```

---

## TS-015: Port Security Violation — Port Err-Disabled

### Symptoms
- FIN-PC-1 on Fa0/6 stops communicating
- `show interfaces Fa0/6` shows `err-disabled`
- `show port-security interface Fa0/6` shows violation count > 0

### Diagnostic Commands
```
show port-security
show port-security interface FastEthernet0/6
show interfaces FastEthernet0/6 status
```

### Root Cause
A second device was connected to Fa0/6 (violation=shutdown mode), triggering err-disable.

### Recovery Procedure
```
! Step 1: Remove unauthorized device
! Step 2: Manually reset the port
interface FastEthernet0/6
 shutdown
exit
interface FastEthernet0/6
 no shutdown
exit
```

### Prevention
```
! Consider using 'restrict' instead of 'shutdown' for non-critical ports
switchport port-security violation restrict
```

### Verification
```
show interfaces FastEthernet0/6 status     ! Connected — not err-disabled
show port-security interface FastEthernet0/6
```
