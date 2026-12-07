# IPv4 Subnetting Plan
## Enterprise Network Infrastructure & Security Lab

---

## Design Principles

- All internal VLANs use RFC 1918 private address space
- Separate /24 subnets per VLAN for simplicity and clear troubleshooting
- Router-to-router links use /30 subnets (point-to-point — 2 usable hosts)
- ISP/WAN subnet uses 203.0.113.0/30 (RFC 5737 TEST-NET-3 for documentation)
- Branch subnets are in the 192.168.70–80 range to avoid overlap
- DHCP ranges start at .21 (or .11 for guest) to reserve static assignments

---

## Headquarters VLANs

### VLAN 10 — IT Department

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 10                             |
| Network ID        | 192.168.10.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.10.1 (HQ-ROUTER .10)  |
| Usable Range      | 192.168.10.1 – 192.168.10.254  |
| Broadcast         | 192.168.10.255                 |
| DHCP Range        | 192.168.10.21 – 192.168.10.254 |
| Static Reserved   | .1 = Gateway, .10–.20 = Admin  |
| Max Hosts         | 254                            |
| Purpose           | IT staff workstations; full inter-VLAN access; management access permitted |

### VLAN 20 — HR Department

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 20                             |
| Network ID        | 192.168.20.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.20.1 (HQ-ROUTER .20)  |
| Usable Range      | 192.168.20.1 – 192.168.20.254  |
| Broadcast         | 192.168.20.255                 |
| DHCP Range        | 192.168.20.21 – 192.168.20.254 |
| Static Reserved   | .1 = Gateway, .10–.20 = Admin  |
| Max Hosts         | 254                            |
| Purpose           | HR workstations; blocked from Finance; can reach servers and internet |

### VLAN 30 — Finance Department

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 30                             |
| Network ID        | 192.168.30.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.30.1 (HQ-ROUTER .30)  |
| Usable Range      | 192.168.30.1 – 192.168.30.254  |
| Broadcast         | 192.168.30.255                 |
| DHCP Range        | 192.168.30.21 – 192.168.30.254 |
| Static Reserved   | .1 = Gateway, .10–.20 = Admin  |
| Max Hosts         | 254                            |
| Purpose           | Finance workstations; isolated from HR and Guest; servers and MGMT access only |

### VLAN 40 — Server Farm

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 40                             |
| Network ID        | 192.168.40.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.40.1 (HQ-ROUTER .40)  |
| Usable Range      | 192.168.40.1 – 192.168.40.254  |
| Broadcast         | 192.168.40.255                 |
| DHCP Range        | None (all servers are static)  |
| Static Assignments| .1 = Gateway, .20 = DHCP-SRV, .21 = DNS-SRV, .22 = HTTP-SRV, .23 = FTP-SRV |
| Max Hosts         | 254                            |
| Purpose           | Internal servers; DHCP relay target; DNS, HTTP, FTP |

### VLAN 50 — Management

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 50                             |
| Network ID        | 192.168.50.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.50.1 (HQ-ROUTER .50)  |
| Usable Range      | 192.168.50.1 – 192.168.50.254  |
| Broadcast         | 192.168.50.255                 |
| DHCP Range        | None (all static)              |
| Static Assignments| .1 = Gateway, .2 = HQ-CORE-SW, .3 = HQ-ACCESS-SW1, .4 = HQ-ACCESS-SW2, .5 = BRANCH-SW |
| Max Hosts         | 254                            |
| Purpose           | Out-of-band management SVI; SSH access control; network admin only |

### VLAN 60 — Guest Network

| Field             | Value                          |
|-------------------|--------------------------------|
| VLAN ID           | 60                             |
| Network ID        | 192.168.60.0                   |
| Subnet Mask       | 255.255.255.0                  |
| CIDR              | /24                            |
| Gateway           | 192.168.60.1 (HQ-ROUTER .60)  |
| Usable Range      | 192.168.60.1 – 192.168.60.254  |
| Broadcast         | 192.168.60.255                 |
| DHCP Range        | 192.168.60.11 – 192.168.60.254 |
| Static Reserved   | .1 = Gateway                   |
| Max Hosts         | 254                            |
| Purpose           | Visitor/BYOD network; blocked from all RFC1918 internal subnets; internet only |

---

## Branch Office VLANs

### VLAN 70 — Branch Users

| Field             | Value                              |
|-------------------|------------------------------------|
| VLAN ID           | 70                                 |
| Network ID        | 192.168.70.0                       |
| Subnet Mask       | 255.255.255.0                      |
| CIDR              | /24                                |
| Gateway           | 192.168.70.1 (BRANCH-ROUTER .70)  |
| Usable Range      | 192.168.70.1 – 192.168.70.254      |
| Broadcast         | 192.168.70.255                     |
| DHCP Range        | 192.168.70.21 – 192.168.70.254     |
| Static Reserved   | .1 = Gateway                       |
| Max Hosts         | 254                                |
| Purpose           | Branch employee workstations; OSPF-routed to HQ |

### VLAN 80 — Branch Management

| Field             | Value                              |
|-------------------|------------------------------------|
| VLAN ID           | 80                                 |
| Network ID        | 192.168.80.0                       |
| Subnet Mask       | 255.255.255.0                      |
| CIDR              | /24                                |
| Gateway           | 192.168.80.1 (BRANCH-ROUTER .80)  |
| Usable Range      | 192.168.80.1 – 192.168.80.254      |
| Broadcast         | 192.168.80.255                     |
| DHCP Range        | None (static)                      |
| Static Reserved   | .1 = Gateway, .2 = BRANCH-SW      |
| Max Hosts         | 254                                |
| Purpose           | Branch switch management |

---

## Point-to-Point Links

### HQ-ROUTER ↔ BRANCH-ROUTER (GigabitEthernet0/0/2 ↔ Gi0/0)

| Field           | Value                         |
|-----------------|-------------------------------|
| Network ID      | 10.10.10.0                    |
| Subnet Mask     | 255.255.255.252               |
| CIDR            | /30                           |
| HQ-ROUTER       | 10.10.10.1                    |
| BRANCH-ROUTER   | 10.10.10.2                    |
| Broadcast       | 10.10.10.3                    |
| Usable Hosts    | 2                             |
| Purpose         | OSPF WAN link between HQ and Branch |

### HQ-ROUTER ↔ ISP-ROUTER (GigabitEthernet0/0/0)

| Field           | Value                         |
|-----------------|-------------------------------|
| Network ID      | 203.0.113.0                   |
| Subnet Mask     | 255.255.255.252               |
| CIDR            | /30                           |
| HQ-ROUTER       | 203.0.113.2                   |
| ISP-ROUTER      | 203.0.113.1                   |
| Broadcast       | 203.0.113.3                   |
| Purpose         | Simulated ISP uplink; NAT/PAT translates internal traffic |

---

## Subnet Overlap Verification

| Subnet              | VLAN / Link        | Overlaps? |
|---------------------|--------------------|-----------|
| 192.168.10.0/24     | VLAN 10 IT         | No        |
| 192.168.20.0/24     | VLAN 20 HR         | No        |
| 192.168.30.0/24     | VLAN 30 Finance    | No        |
| 192.168.40.0/24     | VLAN 40 Servers    | No        |
| 192.168.50.0/24     | VLAN 50 MGMT       | No        |
| 192.168.60.0/24     | VLAN 60 Guest      | No        |
| 192.168.70.0/24     | VLAN 70 Branch     | No        |
| 192.168.80.0/24     | VLAN 80 Branch MGMT| No        |
| 10.10.10.0/30       | HQ↔Branch WAN      | No        |
| 203.0.113.0/30      | HQ↔ISP WAN         | No        |

All subnets are non-overlapping. ✅

---

## Static IP Assignments Summary

| Device          | IP Address      | VLAN | Role             |
|-----------------|-----------------|------|------------------|
| HQ-ROUTER .10   | 192.168.10.1    | 10   | Default Gateway  |
| HQ-ROUTER .20   | 192.168.20.1    | 20   | Default Gateway  |
| HQ-ROUTER .30   | 192.168.30.1    | 30   | Default Gateway  |
| HQ-ROUTER .40   | 192.168.40.1    | 40   | Default Gateway  |
| HQ-ROUTER .50   | 192.168.50.1    | 50   | Default Gateway  |
| HQ-ROUTER .60   | 192.168.60.1    | 60   | Default Gateway  |
| HQ-CORE-SW SVI  | 192.168.50.2    | 50   | Switch Mgmt      |
| HQ-ACCESS-SW1   | 192.168.50.3    | 50   | Switch Mgmt      |
| HQ-ACCESS-SW2   | 192.168.50.4    | 50   | Switch Mgmt      |
| BRANCH-ROUTER   | 192.168.70.1    | 70   | Default Gateway  |
| BRANCH-SW SVI   | 192.168.80.2    | 80   | Switch Mgmt      |
| DHCP Server     | 192.168.40.20   | 40   | DHCP Service     |
| DNS Server      | 192.168.40.21   | 40   | DNS Service      |
| HTTP Server     | 192.168.40.22   | 40   | Web Service      |
| FTP Server      | 192.168.40.23   | 40   | FTP Service      |
| ISP Router      | 203.0.113.1     | WAN  | ISP Gateway      |
| HQ-ROUTER WAN   | 203.0.113.2     | WAN  | NAT Public IP    |
