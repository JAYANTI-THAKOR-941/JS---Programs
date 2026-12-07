# Connectivity Tests & Test Case Tracker
## Enterprise Network Infrastructure & Security Lab

---

## Test Methodology

- All tests are performed inside Cisco Packet Tracer
- Commands are entered on the Packet Tracer device CLI or from PC Command Prompt
- Results must be completed by the student/engineer after implementing the lab
- Tests labeled **"Not Tested"** have not been run yet and must not be assumed to pass
- A test **Passes** only when the Actual Result matches the Expected Result exactly

---

## Test Cases

### TC-001: Intra-VLAN Connectivity — IT Department

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-001 |
| **Objective**      | Verify that IT-PC-1 can ping IT-PC-2 within the same VLAN |
| **Initial Conditions** | IT-PC-1 and IT-PC-2 are powered on, assigned to VLAN 10, have DHCP addresses |
| **Commands**       | `ping 192.168.10.x` from IT-PC-1 CMD |
| **Expected Result** | 5/5 ping replies, 0% loss |
| **Actual Result**  | *[Not Tested — complete after lab build]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Check VLAN assignment: `show vlan brief` on switch; verify DHCP lease; check STP port state |

---

### TC-002: DHCP Assignment — IT VLAN

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-002 |
| **Objective**      | Verify IT-PC-1 receives a DHCP address in the 192.168.10.21–254 range |
| **Initial Conditions** | DHCP pool VLAN10_IT configured; PC set to DHCP |
| **Commands**       | PC → Desktop → IP Configuration → DHCP; or `ipconfig /renew` |
| **Expected Result** | IP: 192.168.10.21+, Mask: 255.255.255.0, GW: 192.168.10.1, DNS: 192.168.40.21 |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Verify `ip dhcp pool VLAN10_IT` on HQ-ROUTER; check `show ip dhcp binding`; verify `ip helper-address` on sub-interface |

---

### TC-003: Inter-VLAN Routing — IT to HR

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-003 |
| **Objective**      | Verify IT-PC-1 (VLAN 10) can ping HR-PC-1 (VLAN 20) |
| **Initial Conditions** | IT_INBOUND ACL applied; Router-on-a-stick configured |
| **Commands**       | `ping 192.168.20.21` from IT-PC-1 |
| **Expected Result** | 5/5 replies — IT has full access |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Check `show ip route` on HQ-ROUTER; verify trunk allowed VLANs; check ACL hit counts |

---

### TC-004: ACL Deny — HR Cannot Reach Finance

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-004 |
| **Objective**      | Verify HR-PC-1 (VLAN 20) cannot ping FIN-PC-1 (VLAN 30) |
| **Initial Conditions** | HR_INBOUND ACL applied inbound on Gi0/0/1.20 |
| **Commands**       | `ping 192.168.30.21` from HR-PC-1 |
| **Expected Result** | Request timed out — all 5 packets fail |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip access-lists HR_INBOUND` — check deny counter increments; verify ACL applied with `show ip interface Gi0/0/1.20` |

---

### TC-005: ACL Deny — Guest Cannot Access Internal Network

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-005 |
| **Objective**      | Verify GUEST-PC-1 (VLAN 60) cannot reach IT-PC-1 (VLAN 10) |
| **Initial Conditions** | GUEST_INBOUND ACL applied inbound on Gi0/0/1.60 |
| **Commands**       | `ping 192.168.10.21` from GUEST-PC-1 |
| **Expected Result** | Request timed out — blocked by GUEST_INBOUND ACL |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Verify ACL blocks 192.168.x.x destinations; `show ip access-lists GUEST_INBOUND` |

---

### TC-006: NAT/PAT — Guest Internet Access

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-006 |
| **Objective**      | Verify GUEST-PC-1 can reach the simulated ISP/internet network |
| **Initial Conditions** | NAT overload configured; GUEST_INBOUND permits non-RFC1918 destinations |
| **Commands**       | `ping 203.0.113.1` (ISP Router) from GUEST-PC-1 |
| **Expected Result** | 5/5 replies via NAT/PAT translation |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip nat translations`; verify `ip nat inside/outside` applied; check NAT_INSIDE_SOURCES ACL |

---

### TC-007: HQ to Branch Connectivity (OSPF)

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-007 |
| **Objective**      | Verify IT-PC-1 (VLAN 10) can ping BRANCH-PC-1 (VLAN 70) |
| **Initial Conditions** | OSPF area 0 configured on both routers; 10.10.10.0/30 WAN link up |
| **Commands**       | `ping 192.168.70.21` from IT-PC-1 |
| **Expected Result** | 5/5 replies via OSPF-learned route |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip ospf neighbor` on HQ-ROUTER; `show ip route ospf`; verify WAN link is up |

---

### TC-008: OSPF Neighbor Verification

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-008 |
| **Objective**      | Verify OSPF adjacency between HQ-ROUTER and BRANCH-ROUTER |
| **Initial Conditions** | OSPF process 1 configured; WAN link active |
| **Commands**       | `show ip ospf neighbor` on HQ-ROUTER |
| **Expected Result** | BRANCH-ROUTER (RID 2.2.2.2) shows in FULL state on Gi0/0/2 |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Check `show ip ospf` process; verify `network` statements; check area IDs match; verify no passive-interface on WAN |

---

### TC-009: Routing Table Verification

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-009 |
| **Objective**      | Verify HQ-ROUTER has OSPF routes to branch subnets |
| **Initial Conditions** | OSPF running; adjacency established |
| **Commands**       | `show ip route` on HQ-ROUTER |
| **Expected Result** | `O` entries for 192.168.70.0/24 and 192.168.80.0/24 via 10.10.10.2 |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | If no `O` routes: check OSPF area, network statements, OSPF hello/dead timers match |

---

### TC-010: Default Route Propagation

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-010 |
| **Objective**      | Verify BRANCH-ROUTER learns the default route from HQ-ROUTER via OSPF |
| **Initial Conditions** | `default-information originate` configured on HQ-ROUTER |
| **Commands**       | `show ip route` on BRANCH-ROUTER |
| **Expected Result** | `O*E2 0.0.0.0/0 via 10.10.10.1` present in routing table |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Verify `default-information originate` under `router ospf 1` on HQ-ROUTER |

---

### TC-011: SSH Connectivity — Management VLAN to HQ-ROUTER

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-011 |
| **Objective**      | Verify a PC in MGMT VLAN can SSH to HQ-ROUTER |
| **Initial Conditions** | SSH v2 configured; RSA key generated; SSH_MGMT_ACCESS ACL applied to VTY |
| **Commands**       | From MGMT-PC: `ssh -l admin 192.168.50.1` |
| **Expected Result** | SSH connection established; login prompt for 'admin' |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip ssh`; verify key exists with `show crypto key mypubkey rsa`; check VTY `transport input ssh` |

---

### TC-012: SSH Denied — Guest VLAN Cannot SSH

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-012 |
| **Objective**      | Verify GUEST-PC-1 cannot SSH to any network device |
| **Initial Conditions** | SSH_MGMT_ACCESS ACL applied to VTY lines; Guest in VLAN 60 |
| **Commands**       | From GUEST-PC: `ssh -l admin 192.168.50.1` |
| **Expected Result** | Connection refused or timeout |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip access-lists SSH_MGMT_ACCESS` — deny counter should increment |

---

### TC-013: DNS Name Resolution

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-013 |
| **Objective**      | Verify DNS-SERVER resolves internal hostnames |
| **Initial Conditions** | DNS-SERVER at 192.168.40.21 configured; PC DNS set to 192.168.40.21 |
| **Commands**       | `nslookup www.entlab.local` from IT-PC-1 (PT: ping www.entlab.local) |
| **Expected Result** | Resolves to 192.168.40.22 (HTTP-SERVER IP) |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Verify DNS server is configured in PT; check DHCP option `dns-server`; verify PC received correct DNS via DHCP |

---

### TC-014: HTTP Server Access

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-014 |
| **Objective**      | Verify IT-PC-1 can browse to HTTP-SERVER (192.168.40.22) |
| **Initial Conditions** | HTTP-SERVER running HTTP service in PT |
| **Commands**       | Open Web Browser in PT on IT-PC-1 → `http://192.168.40.22` |
| **Expected Result** | HTTP 200 OK — default webpage displayed |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Verify HTTP service enabled on server; check routing; check ACLs |

---

### TC-015: Trunk Verification — HQ-CORE-SW

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-015 |
| **Objective**      | Verify trunk configuration and allowed VLANs on HQ-CORE-SW |
| **Initial Conditions** | Trunk ports configured; VLANs created |
| **Commands**       | `show interfaces trunk` on HQ-CORE-SW |
| **Expected Result** | Gi0/1 and Gi0/2 show as trunk; VLANs 10,20,30,40,50,60 in allowed and active |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Check `show vlan brief` for VLAN existence; verify `switchport trunk allowed vlan` |

---

### TC-016: VLAN Membership Verification

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-016 |
| **Objective**      | Verify all access ports are in correct VLANs |
| **Initial Conditions** | VLANs created and ports assigned |
| **Commands**       | `show vlan brief` on HQ-ACCESS-SW1 |
| **Expected Result** | Fa0/1-3 in VLAN 10; Fa0/4-5 in VLAN 20; Fa0/6-7 in VLAN 30; Fa0/8 in VLAN 60 |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | If port in VLAN 1: run `switchport access vlan [id]` on the port |

---

### TC-017: Port Security Violation Test

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-017 |
| **Objective**      | Verify port security triggers when an unauthorized device connects |
| **Initial Conditions** | Fa0/6 has max 1 MAC, violation=shutdown; FIN-PC-1 connected |
| **Commands**       | Connect a second PC to Fa0/6; `show port-security interface Fa0/6` |
| **Expected Result** | Port enters err-disabled state; violation counter increments |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | To recover: `interface Fa0/6` → `shutdown` → `no shutdown` |

---

### TC-018: STP Status Verification

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-018 |
| **Objective**      | Verify HQ-CORE-SW is the root bridge for all VLANs |
| **Initial Conditions** | STP PVST+ configured; priority 4096 on HQ-CORE-SW |
| **Commands**       | `show spanning-tree` on HQ-CORE-SW and HQ-ACCESS-SW1 |
| **Expected Result** | HQ-CORE-SW shows "This bridge is the root"; ACCESS-SW1 shows root port |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | If not root: lower priority value wins; check `show spanning-tree vlan 10 detail` |

---

### TC-019: EtherChannel Verification

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-019 |
| **Objective**      | Verify LACP EtherChannel between HQ-CORE-SW and HQ-ACCESS-SW1 is operational |
| **Initial Conditions** | LACP configured (mode active/passive); Port-Channel 1 created |
| **Commands**       | `show etherchannel summary` on HQ-CORE-SW |
| **Expected Result** | Po1(SU) — S=Layer2, U=in use; Fa0/23-24 shown as bundled |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | Check `show lacp neighbor`; verify both ends have matching speed/duplex/VLAN config |

---

### TC-020: IPv6 Connectivity Test

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-020 |
| **Objective**      | Verify IPv6 connectivity between HQ-ROUTER sub-interfaces |
| **Initial Conditions** | IPv6 unicast-routing enabled; addresses configured |
| **Commands**       | `ping ipv6 2001:DB8:CAFE:20::1` from HQ-ROUTER CLI |
| **Expected Result** | 5/5 IPv6 ping replies to VLAN 20 gateway |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ipv6 interface brief`; verify `ipv6 unicast-routing` is enabled |

---

### TC-021: Link Failure Troubleshooting — WAN Link Down

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-021 |
| **Objective**      | Simulate WAN link failure and verify OSPF route withdrawal |
| **Initial Conditions** | OSPF running normally; branch reachable |
| **Commands**       | On HQ-ROUTER: `interface Gi0/0/2` → `shutdown`; then `show ip route` |
| **Expected Result** | Branch subnets (192.168.70.x, 192.168.80.x) removed from HQ-ROUTER routing table |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | After `no shutdown`, OSPF should re-establish within 10s (hello/dead timers) |

---

### TC-022: Finance Access Restriction — Cannot Reach Internet

| Field              | Value |
|--------------------|-------|
| **Test ID**        | TC-022 |
| **Objective**      | Verify Finance PCs cannot reach ISP/internet (policy requirement) |
| **Initial Conditions** | FINANCE_INBOUND ACL applied; `deny ip 192.168.30.x any` at end |
| **Commands**       | `ping 203.0.113.1` from FIN-PC-1 |
| **Expected Result** | Request timed out |
| **Actual Result**  | *[Not Tested]* |
| **Status**         | ⬜ Not Tested |
| **Troubleshooting** | `show ip access-lists FINANCE_INBOUND` — verify deny any counter |

---

## Test Summary Dashboard

| Test ID | Description                        | Status        |
|---------|------------------------------------|---------------|
| TC-001  | IT intra-VLAN ping                 | ⬜ Not Tested |
| TC-002  | DHCP assignment IT VLAN            | ⬜ Not Tested |
| TC-003  | Inter-VLAN IT → HR                 | ⬜ Not Tested |
| TC-004  | ACL HR → Finance denied            | ⬜ Not Tested |
| TC-005  | ACL Guest → Internal denied        | ⬜ Not Tested |
| TC-006  | Guest → Internet via NAT           | ⬜ Not Tested |
| TC-007  | HQ → Branch (OSPF)                 | ⬜ Not Tested |
| TC-008  | OSPF neighbor adjacency            | ⬜ Not Tested |
| TC-009  | Routing table verification         | ⬜ Not Tested |
| TC-010  | Default route propagation          | ⬜ Not Tested |
| TC-011  | SSH from MGMT VLAN                 | ⬜ Not Tested |
| TC-012  | SSH denied from Guest VLAN         | ⬜ Not Tested |
| TC-013  | DNS name resolution                | ⬜ Not Tested |
| TC-014  | HTTP server access                 | ⬜ Not Tested |
| TC-015  | Trunk verification                 | ⬜ Not Tested |
| TC-016  | VLAN membership                    | ⬜ Not Tested |
| TC-017  | Port security violation            | ⬜ Not Tested |
| TC-018  | STP root bridge                    | ⬜ Not Tested |
| TC-019  | EtherChannel LACP                  | ⬜ Not Tested |
| TC-020  | IPv6 connectivity                  | ⬜ Not Tested |
| TC-021  | Link failure / OSPF convergence    | ⬜ Not Tested |
| TC-022  | Finance internet denied            | ⬜ Not Tested |

> **Instruction:** After building the lab in Packet Tracer, run each test and update the "Actual Result" and "Status" fields.  
> Status options: ✅ Pass | ❌ Fail | ⬜ Not Tested
