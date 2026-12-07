# 🌐 Enterprise Network Infrastructure & Security Lab
### CCNA Portfolio Project — Production-Quality Enterprise Network Simulation

[![CCNA](https://img.shields.io/badge/CCNA-Portfolio%20Project-blue?style=flat-square&logo=cisco)](https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html)
[![Cisco Packet Tracer](https://img.shields.io/badge/Cisco-Packet%20Tracer-1BA0D7?style=flat-square&logo=cisco)](https://www.netacad.com/courses/packet-tracer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)

---

## 📋 Project Overview

This project is a **complete, simulated enterprise network** designed for CCNA exam preparation, portfolio demonstration, and real-world networking practice. Built in **Cisco Packet Tracer**, it implements a two-site enterprise (headquarters + branch) with comprehensive security, dynamic routing, and redundancy.

> **Honest Disclaimer:** This is a Packet Tracer simulation. Test results must be completed manually after building in PT. The `.pkt` file must be assembled in the Packet Tracer GUI using the provided configurations. No live router access or real internet connectivity is involved.

---

## 🎯 Project Goals

- ✅ Design a complete enterprise network topology with HQ and Branch
- ✅ Implement VLANs, trunking, and inter-VLAN routing
- ✅ Configure dynamic routing with OSPF Area 0
- ✅ Deploy NAT/PAT for simulated internet access
- ✅ Implement comprehensive ACL security policies
- ✅ Configure SSH-secured device management
- ✅ Set up DHCP, DNS, HTTP, and FTP services
- ✅ Implement STP, EtherChannel, and link redundancy
- ✅ Configure IPv6 dual-stack on all interfaces
- ✅ Document 22 test cases and 15 troubleshooting scenarios
- ✅ Publish professional GitHub repository with documentation

---

## 🗺️ Network Topology

```
                    ┌─────────────────────────────┐
                    │      SIMULATED INTERNET      │
                    │   ISP-ROUTER: 203.0.113.1    │
                    └──────────────┬──────────────┘
                                   │ 203.0.113.0/30 (WAN)
                    ┌──────────────▼──────────────┐
                    │         HQ-ROUTER            │
          ┌─────────│    ISR 4321  / Router-PT     │─────────┐
          │         │  OSPF, NAT/PAT, DHCP, SSH   │         │
          │         └──────────────┬──────────────┘         │
          │         10.10.10.0/30  │ 802.1Q trunk            │ 10.10.10.0/30
          │                        │                         │
          │         ┌──────────────▼──────────────┐   ┌─────▼─────────────┐
          │         │         HQ-CORE-SW           │   │   BRANCH-ROUTER   │
          │         │     Catalyst 3560            │   │   ISR 2911        │
          │         │  STP Root, EtherChannel      │   │ OSPF, DHCP        │
          │         └────────┬──────────┬──────────┘   └─────┬─────────────┘
          │                  │  Po1     │ Trunk              │ Trunk
          │        ┌─────────▼───┐  ┌───▼─────────┐   ┌─────▼─────────────┐
          │        │HQ-ACCESS-SW1│  │HQ-ACCESS-SW2│   │   BRANCH-SW       │
          │        │  2960       │  │  2960       │   │   2960            │
          │        │ (LACP)      │  │ (Server Rm) │   └────────┬──────────┘
          │        └──────┬──────┘  └──────┬──────┘           │
          │               │                │          VLAN70: 192.168.70.0/24
          │     VLANs 10,20,30,60  VLAN 40 (Servers)    BR-PC-1, BR-PC-2
          │     IT·HR·Finance·Guest  DHCP·DNS·HTTP·FTP
          └──────────────────────────────────────────────────
```

---

## 📊 VLAN & Subnetting Table

| VLAN | Name                | Subnet              | Gateway         | DHCP Range                    | Purpose                        |
|------|---------------------|---------------------|-----------------|-------------------------------|--------------------------------|
| 10   | IT_DEPARTMENT       | 192.168.10.0/24     | 192.168.10.1    | .21 – .254                    | IT staff — full access         |
| 20   | HR_DEPARTMENT       | 192.168.20.0/24     | 192.168.20.1    | .21 – .254                    | HR — blocked from Finance      |
| 30   | FINANCE_DEPARTMENT  | 192.168.30.0/24     | 192.168.30.1    | .21 – .254                    | Finance — isolated             |
| 40   | SERVER_FARM         | 192.168.40.0/24     | 192.168.40.1    | Static only                   | DHCP, DNS, HTTP, FTP servers   |
| 50   | MANAGEMENT          | 192.168.50.0/24     | 192.168.50.1    | Static only                   | Network device SVIs            |
| 60   | GUEST_NETWORK       | 192.168.60.0/24     | 192.168.60.1    | .11 – .254                    | Visitors — internet only       |
| 70   | BRANCH_USERS        | 192.168.70.0/24     | 192.168.70.1    | .21 – .254                    | Branch employees               |
| 80   | BRANCH_MGMT         | 192.168.80.0/24     | 192.168.80.1    | Static only                   | Branch switch management       |
| 99   | UNUSED_PARKING      | N/A                 | N/A             | None                          | Unused port security baseline  |

---

## 🛡️ Security Policies

| Source        | Destination     | Access | Mechanism              |
|---------------|-----------------|--------|------------------------|
| IT (VLAN 10)  | Any             | ✅     | IT_INBOUND ACL         |
| HR (VLAN 20)  | Finance (V30)   | ❌     | HR_INBOUND deny rule   |
| Finance (V30) | HR, Guest, Internet | ❌  | FINANCE_INBOUND ACL    |
| Guest (V60)   | Any RFC1918     | ❌     | GUEST_INBOUND ACL      |
| MGMT (V50)    | SSH to devices  | ✅     | SSH_MGMT_ACCESS ACL    |
| Others        | SSH to devices  | ❌     | SSH_MGMT_ACCESS deny   |

---

## 🛠️ Technologies & Features

| Category          | Technology                         |
|-------------------|------------------------------------|
| Platform          | Cisco Packet Tracer 8.x            |
| Routing Protocol  | OSPF Area 0 (IPv4 + IPv6)          |
| VLAN/Switching    | 802.1Q, PVST+ STP, EtherChannel LACP |
| Internet Access   | NAT Overload / PAT                 |
| Security          | Extended/Standard ACLs, SSH v2, Port Security, BPDUGuard |
| Addressing        | IPv4 (RFC1918) + IPv6 Dual-Stack   |
| Services          | DHCP, DNS, HTTP, FTP (Packet Tracer servers) |
| Redundancy        | STP PortFast, EtherChannel (LACP)  |
| Dashboard         | React + Vite + TypeScript + Tailwind CSS |

---

## 📁 Repository Structure

```
enterprise-network-infrastructure-security-lab/
├── README.md                     ← You are here
├── LICENSE
├── .gitignore
├── topology/
│   ├── network-topology.png      ← Topology diagram
│   └── device-inventory.md       ← Full device table
├── configs/
│   ├── hq-router.txt             ← Complete HQ router IOS config
│   ├── branch-router.txt         ← Branch router IOS config
│   ├── core-switch.txt           ← HQ core switch config
│   └── access-switch.txt         ← HQ access switch config
├── addressing/
│   ├── ipv4-subnetting.md        ← Full subnetting tables
│   ├── ipv6-addressing.md        ← IPv6 address plan
│   └── vlan-plan.md              ← VLAN design document
├── security/
│   ├── acl-policy.md             ← All 6 ACLs documented
│   ├── device-hardening.md       ← Hardening guide
│   └── security-testing.md       ← Security test procedures
├── testing/
│   ├── connectivity-tests.md     ← 22 test cases
│   └── troubleshooting-lab.md    ← 15 fault scenarios
├── screenshots/
│   └── README.md                 ← Add PT screenshots here
├── documentation/
│   ├── project-report.md
│   ├── implementation-guide.md
│   └── interview-questions.md    ← CCNA interview prep
└── src/                          ← React dashboard source
```

---

## 🚀 How to Reproduce the Lab

### Prerequisites
- Cisco Packet Tracer 8.x (free via NetAcad)
- Basic CCNA knowledge

### Step-by-Step

1. **Build the topology** in Packet Tracer (see `topology/network-topology.png`)
2. **Add devices:** 2x Router-PT (or ISR), 3x 2960, 1x 3560, servers, PCs
3. **Connect interfaces** as shown in the topology
4. **Apply configurations** from `/configs/*.txt` on each device
5. **Configure servers:** Enable DHCP, DNS (add A records), HTTP, FTP services
6. **Run tests** from `testing/connectivity-tests.md`
7. **Document results** — fill in the "Actual Result" column

### Dashboard (React)

```bash
npm install
npm run dev
# Open http://localhost:5173
```

---

## 📝 Resume-Ready Project Description

**Enterprise Network Infrastructure & Security Lab** — Cisco Packet Tracer  
*Technologies: Cisco IOS, OSPF, VLANs, NAT/PAT, ACLs, SSH, STP, EtherChannel, IPv6, DHCP, DNS*

- Designed and implemented a complete enterprise network with HQ and branch office connectivity
- Configured 9 VLANs with inter-VLAN routing via router-on-a-stick (802.1Q sub-interfaces)
- Deployed OSPF Area 0 for dynamic routing with default-route propagation to branch
- Implemented NAT/PAT overload for simulated internet access across all internal VLANs
- Enforced network security via extended ACLs (HR↔Finance isolation, guest network restriction)
- Secured all devices with SSH v2, RSA 2048-bit keys, and management ACL on VTY lines
- Configured EtherChannel (LACP) uplinks and STP PVST+ with root bridge control
- Set up DHCP pools with ip helper-address relay and DNS service for internal name resolution
- Implemented IPv6 dual-stack with SLAAC on all routed interfaces
- Documented 22 functional test cases and 15 real-world troubleshooting scenarios

---

## ❓ CCNA Interview Questions

See [`documentation/interview-questions.md`](./documentation/interview-questions.md) for 30+ questions with answers covering every technology in this lab.

---

## ⚠️ Limitations & Compatibility

- This is a **Packet Tracer simulation** — not a production network
- Packet Tracer does not support all IOS XE features (e.g., IOS XE-specific AAA, SNMP v3, advanced NAT)
- EtherChannel requires matching interface speed/duplex on both ends in PT
- The `.pkt` file must be created manually — this tool cannot generate binary PT files
- IPv6 OSPFv3 support varies by PT version
- No real internet connectivity — ISP is simulated via Router-PT

---

## 📄 License

MIT License — see [LICENSE](./LICENSE) for details.
