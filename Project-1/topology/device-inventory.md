# Device Inventory
## Enterprise Network Infrastructure & Security Lab

---

## Headquarters Devices

| # | Device Name      | Type         | Packet Tracer Model  | Role                          | Management IP   |
|---|------------------|--------------|----------------------|-------------------------------|-----------------|
| 1 | HQ-ROUTER        | Router       | ISR4321 / Router-PT  | Edge Router, DHCP, NAT, OSPF  | 192.168.50.1    |
| 2 | HQ-CORE-SW       | L2 Switch    | 3560-24PS / SW-PT    | Core/Distribution Switch      | 192.168.50.2    |
| 3 | HQ-ACCESS-SW1    | L2 Switch    | 2960-24TT            | Access — IT/HR/Finance/Guest  | 192.168.50.3    |
| 4 | HQ-ACCESS-SW2    | L2 Switch    | 2960-24TT            | Access — Server Room          | 192.168.50.4    |
| 5 | DHCP-SERVER      | Server       | Server-PT            | DHCP Service                  | 192.168.40.20   |
| 6 | DNS-SERVER       | Server       | Server-PT            | DNS Service                   | 192.168.40.21   |
| 7 | HTTP-SERVER      | Server       | Server-PT            | HTTP/Web Service              | 192.168.40.22   |
| 8 | FTP-SERVER       | Server       | Server-PT            | FTP Service                   | 192.168.40.23   |
| 9 | IT-PC-1          | End Host     | PC-PT                | IT Department Workstation     | DHCP 10.x       |
|10 | IT-PC-2          | End Host     | PC-PT                | IT Department Workstation     | DHCP 10.x       |
|11 | IT-PC-3          | End Host     | PC-PT                | IT Department Workstation     | DHCP 10.x       |
|12 | HR-PC-1          | End Host     | PC-PT                | HR Department Workstation     | DHCP 20.x       |
|13 | HR-PC-2          | End Host     | PC-PT                | HR Department Workstation     | DHCP 20.x       |
|14 | FIN-PC-1         | End Host     | PC-PT                | Finance Workstation           | DHCP 30.x       |
|15 | FIN-PC-2         | End Host     | PC-PT                | Finance Workstation           | DHCP 30.x       |
|16 | MGMT-PC          | End Host     | PC-PT                | Network Management Workstation| Static 50.10    |
|17 | GUEST-PC-1       | End Host     | PC-PT                | Guest/Visitor PC              | DHCP 60.x       |

---

## Branch Office Devices

| # | Device Name      | Type         | Packet Tracer Model  | Role                          | Management IP   |
|---|------------------|--------------|----------------------|-------------------------------|-----------------|
|18 | BRANCH-ROUTER    | Router       | ISR2911 / Router-PT  | Branch Edge Router, DHCP, OSPF| 192.168.80.1    |
|19 | BRANCH-SW        | L2 Switch    | 2960-24TT            | Branch Access Switch          | 192.168.80.2    |
|20 | BR-PC-1          | End Host     | PC-PT                | Branch Workstation            | DHCP 70.x       |
|21 | BR-PC-2          | End Host     | PC-PT                | Branch Workstation            | DHCP 70.x       |

---

## ISP / Simulated Internet

| # | Device Name      | Type         | Packet Tracer Model  | Role                          | IP Address      |
|---|------------------|--------------|----------------------|-------------------------------|-----------------|
|22 | ISP-ROUTER       | Router       | Router-PT            | Simulated ISP/Internet        | 203.0.113.1     |
|23 | INTERNET-PC      | End Host     | PC-PT                | Simulated External Host       | Static (ISP net)|

---

## Interface Summary — HQ-ROUTER

| Interface         | Connected To       | IP Address      | Description          |
|-------------------|--------------------|-----------------|----------------------|
| GigabitEthernet0/0/0 | ISP-ROUTER Gi0/0| 203.0.113.2/30  | WAN — ISP Uplink     |
| GigabitEthernet0/0/1 | HQ-CORE-SW Gi0/1| (trunk)        | LAN Trunk            |
| GigabitEthernet0/0/1.10 | —            | 192.168.10.1/24 | VLAN 10 IT GW        |
| GigabitEthernet0/0/1.20 | —            | 192.168.20.1/24 | VLAN 20 HR GW        |
| GigabitEthernet0/0/1.30 | —            | 192.168.30.1/24 | VLAN 30 Finance GW   |
| GigabitEthernet0/0/1.40 | —            | 192.168.40.1/24 | VLAN 40 Servers GW   |
| GigabitEthernet0/0/1.50 | —            | 192.168.50.1/24 | VLAN 50 MGMT GW      |
| GigabitEthernet0/0/1.60 | —            | 192.168.60.1/24 | VLAN 60 Guest GW     |
| GigabitEthernet0/0/2 | BRANCH-ROUTER Gi0/0| 10.10.10.1/30| WAN — Branch Link    |
| Loopback0         | —                  | 1.1.1.1/32      | OSPF Router-ID       |

---

## Cable Types Used

| Connection                              | Cable Type              |
|-----------------------------------------|-------------------------|
| PC → Access Switch                      | Straight-through copper |
| Switch → Switch (same layer)            | Crossover copper        |
| Router → Switch                         | Straight-through copper |
| Router → Router (direct)               | Crossover copper        |
| Router → Router (via WAN cloud)        | Serial DCE/DTE or copper|
| Server → Access Switch                  | Straight-through copper |

> **Note:** Cisco Packet Tracer auto-detects cable type in some versions. Use the "Automatically Choose Connection Type" option if available.

---

## Packet Tracer Compatibility Notes

| Feature                    | PT Support | Notes                                           |
|----------------------------|------------|-------------------------------------------------|
| Router-on-a-stick (dot1Q)  | ✅ Yes    | Sub-interfaces on 2911/4321                     |
| OSPF (IPv4)                | ✅ Yes    | Process 1, Area 0 tested                        |
| OSPF (IPv6/OSPFv3)         | ⚠️ Partial| Supported on newer PT versions                  |
| NAT/PAT overload           | ✅ Yes    | Requires `ip nat inside/outside`                |
| EtherChannel (LACP)        | ✅ Yes    | 3560 switches; physical ports must match        |
| SSH v2                     | ✅ Yes    | Requires `crypto key generate rsa modulus 2048` |
| IPv6 SLAAC                 | ✅ Yes    | RA sent by router with `ipv6 unicast-routing`   |
| DHCPv6 Stateless           | ✅ Yes    | `ipv6 nd other-config-flag`                     |
| Port Security              | ✅ Yes    | 2960/3560                                       |
| STP PVST+                  | ✅ Yes    | Default on PT switches                          |
| BPDU Guard / PortFast      | ✅ Yes    | Global or per-interface                         |
| FTP Server                 | ✅ Yes    | Server-PT built-in service                      |
| HTTP Server                | ✅ Yes    | Server-PT built-in service                      |
| DNS Server                 | ✅ Yes    | Server-PT built-in service                      |
| Real .pkt file generation  | ❌ No     | Must be built manually in Packet Tracer GUI     |
| Real internet access       | ❌ No     | Simulated only via ISP-ROUTER                   |
| Production firewall (ASA)  | ⚠️ Limited| ASA 5505 available in some PT versions         |
