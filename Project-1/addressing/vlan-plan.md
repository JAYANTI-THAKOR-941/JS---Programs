# VLAN Plan
## Enterprise Network Infrastructure & Security Lab

---

## VLAN Summary Table

| VLAN ID | Name               | Subnet              | Gateway       | Purpose                          | Devices          |
|---------|--------------------|---------------------|---------------|----------------------------------|------------------|
| 10      | IT_DEPARTMENT      | 192.168.10.0/24     | 192.168.10.1  | IT staff workstations            | IT-PC-1 to IT-PC-3 |
| 20      | HR_DEPARTMENT      | 192.168.20.0/24     | 192.168.20.1  | HR workstations                  | HR-PC-1, HR-PC-2 |
| 30      | FINANCE_DEPARTMENT | 192.168.30.0/24     | 192.168.30.1  | Finance isolated workstations    | FIN-PC-1, FIN-PC-2 |
| 40      | SERVER_FARM        | 192.168.40.0/24     | 192.168.40.1  | Internal servers                 | DHCP, DNS, HTTP, FTP |
| 50      | MANAGEMENT         | 192.168.50.0/24     | 192.168.50.1  | Network device management SVIs   | All switch SVIs  |
| 60      | GUEST_NETWORK      | 192.168.60.0/24     | 192.168.60.1  | Visitor/BYOD internet only       | GUEST-PC-1       |
| 70      | BRANCH_USERS       | 192.168.70.0/24     | 192.168.70.1  | Branch employee workstations     | BR-PC-1, BR-PC-2 |
| 80      | BRANCH_MGMT        | 192.168.80.0/24     | 192.168.80.1  | Branch switch management         | BRANCH-SW SVI    |
| 99      | UNUSED_PARKING     | N/A                 | N/A           | Inactive unused ports parked here| No active hosts  |

---

## VLAN Descriptions & Security Context

### VLAN 10 — IT_DEPARTMENT
- **Users:** IT administrators and network engineers
- **Access Level:** Full inter-VLAN routing permitted
- **SSH Access:** Permitted to all network devices
- **Special:** DHCP relay to 192.168.40.20

### VLAN 20 — HR_DEPARTMENT
- **Users:** Human Resources staff
- **Access Level:** Access to servers and internet; **denied** access to Finance (VLAN 30)
- **ACL Applied:** `HR_INBOUND` on HQ-ROUTER Gi0/0/1.20

### VLAN 30 — FINANCE_DEPARTMENT
- **Users:** Finance department
- **Access Level:** Access to servers only; **denied** to HR and Guest
- **ACL Applied:** `FINANCE_INBOUND` on HQ-ROUTER Gi0/0/1.30
- **Compliance Note:** Isolated to support PCI-DSS/SOX-style segmentation

### VLAN 40 — SERVER_FARM
- **Hosts:** DHCP (192.168.40.20), DNS (192.168.40.21), HTTP (192.168.40.22), FTP (192.168.40.23)
- **Access:** Accessible from all internal VLANs (10, 20, 30, 70) but not Guest
- **No DHCP pool** — all static assignments

### VLAN 50 — MANAGEMENT
- **Purpose:** Out-of-band management channel for all network devices
- **Access:** Restricted to network operations team only
- **SSH control:** `SSH_MGMT_ACCESS` ACL permits only this VLAN and IT VLAN for SSH

### VLAN 60 — GUEST_NETWORK
- **Users:** Visitors, contractors, BYOD
- **Access Level:** Internet-only (post-NAT); all RFC1918 destinations blocked
- **ACL Applied:** `GUEST_INBOUND` on HQ-ROUTER Gi0/0/1.60
- **DHCP:** Short lease (4 hours), separate pool

### VLAN 70 — BRANCH_USERS
- **Users:** Branch office employees
- **Access:** Full HQ server access via OSPF routing
- **DHCP Relay:** Points to central DHCP server at 192.168.40.20

### VLAN 80 — BRANCH_MGMT
- **Purpose:** Branch switch management SVI
- **Access:** SSH restricted via `SSH_MGMT_ACCESS` ACL

### VLAN 99 — UNUSED_PARKING
- **Purpose:** Security baseline — all unused switchports placed here and shut down
- **No hosts** should ever be active on this VLAN
- **Prevents** unauthorized devices from obtaining network connectivity on unused ports

---

## Trunk Configuration

| Trunk Link                        | Native VLAN | Allowed VLANs           | Protocol |
|-----------------------------------|-------------|-------------------------|----------|
| HQ-ROUTER ↔ HQ-CORE-SW           | VLAN 50     | 10,20,30,40,50,60       | 802.1Q   |
| HQ-CORE-SW ↔ HQ-ACCESS-SW1 (LACP)| VLAN 50     | 10,20,30,50,60          | 802.1Q   |
| HQ-CORE-SW ↔ HQ-ACCESS-SW2       | VLAN 50     | 40,50                   | 802.1Q   |
| BRANCH-ROUTER ↔ BRANCH-SW        | VLAN 80     | 70,80                   | 802.1Q   |

> **Native VLAN:** VLAN 50 (Management) is used as the native VLAN on trunk links.  
> This ensures untagged management traffic stays on the management VLAN.  
> Do NOT use VLAN 1 as the native VLAN — this is a security best practice.

---

## VLAN Access Port Assignments (HQ-ACCESS-SW1)

| Port Range   | VLAN | Description          |
|--------------|------|----------------------|
| Fa0/1 – Fa0/3 | 10  | IT Department PCs   |
| Fa0/4 – Fa0/5 | 20  | HR Department PCs   |
| Fa0/6 – Fa0/7 | 30  | Finance PCs         |
| Fa0/8         | 60  | Guest PC            |
| Fa0/9 – Fa0/22| 99  | Unused (shutdown)   |
| Fa0/23 – 24   | Trunk | LACP to Core-SW   |

## VLAN Access Port Assignments (HQ-ACCESS-SW2 — Server Room)

| Port      | VLAN | Device           | Static IP       |
|-----------|------|------------------|-----------------|
| Fa0/1     | 40   | DHCP-SERVER      | 192.168.40.20   |
| Fa0/2     | 40   | DNS-SERVER       | 192.168.40.21   |
| Fa0/3     | 40   | HTTP-SERVER      | 192.168.40.22   |
| Fa0/4     | 40   | FTP-SERVER       | 192.168.40.23   |
| Fa0/5–22  | 99   | Unused (shutdown)| —               |
| Fa0/23–24 | Trunk| To HQ-CORE-SW   | —               |
