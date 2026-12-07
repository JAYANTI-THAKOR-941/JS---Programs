# IPv6 Addressing Plan
## Enterprise Network Infrastructure & Security Lab

---

## Design Overview

This lab implements **IPv6 dual-stack** on all routed interfaces alongside IPv4.  
Prefix: `2001:DB8:CAFE::/48` is used for LAN segments (RFC 3849 documentation range).  
WAN links use `2001:DB8:DEAD::/48`.

> **Note:** `2001:DB8::/32` is an IETF documentation prefix (RFC 3849).  
> In a production environment, your ISP assigns a globally routable /48 or /56 delegation.

---

## Global Unicast Assignments

### HQ-ROUTER Sub-interfaces

| Interface       | IPv6 Address             | Prefix | VLAN | Description      |
|-----------------|--------------------------|--------|------|------------------|
| Gi0/0/1.10      | 2001:DB8:CAFE:10::1/64   | /64    | 10   | IT Gateway       |
| Gi0/0/1.20      | 2001:DB8:CAFE:20::1/64   | /64    | 20   | HR Gateway       |
| Gi0/0/1.30      | 2001:DB8:CAFE:30::1/64   | /64    | 30   | Finance Gateway  |
| Gi0/0/1.40      | 2001:DB8:CAFE:40::1/64   | /64    | 40   | Servers Gateway  |
| Gi0/0/1.50      | 2001:DB8:CAFE:50::1/64   | /64    | 50   | MGMT Gateway     |
| Gi0/0/1.60      | 2001:DB8:CAFE:60::1/64   | /64    | 60   | Guest Gateway    |
| Gi0/0/2         | 2001:DB8:DEAD:1::1/64    | /64    | WAN  | Link to Branch   |

### BRANCH-ROUTER Interfaces

| Interface       | IPv6 Address             | Prefix | VLAN | Description         |
|-----------------|--------------------------|--------|------|---------------------|
| Gi0/0           | 2001:DB8:DEAD:1::2/64    | /64    | WAN  | Link to HQ          |
| Gi0/1.70        | 2001:DB8:CAFE:70::1/64   | /64    | 70   | Branch Users GW     |
| Gi0/1.80        | 2001:DB8:CAFE:80::1/64   | /64    | 80   | Branch MGMT GW      |

---

## End-host IPv6 Addressing

End hosts use **SLAAC (Stateless Address Auto-Configuration)** via Router Advertisements.  
The router sends RA messages with the /64 prefix; hosts auto-generate their Interface ID (EUI-64 or random).

Alternatively, DHCPv6 stateless mode (`ipv6 nd other-config-flag`) can distribute DNS server addresses.

### Example SLAAC Addresses

| Host          | VLAN | IPv6 Prefix         | Auto-configured IID Example     |
|---------------|------|---------------------|----------------------------------|
| IT-PC-1       | 10   | 2001:DB8:CAFE:10::/64 | 2001:DB8:CAFE:10::AABB:CC01   |
| HR-PC-1       | 20   | 2001:DB8:CAFE:20::/64 | 2001:DB8:CAFE:20::AABB:CC10   |
| FIN-PC-1      | 30   | 2001:DB8:CAFE:30::/64 | 2001:DB8:CAFE:30::AABB:CC20   |
| DNS-SERVER    | 40   | 2001:DB8:CAFE:40::/64 | 2001:DB8:CAFE:40::40:21       |
| GUEST-PC-1    | 60   | 2001:DB8:CAFE:60::/64 | 2001:DB8:CAFE:60::AABB:CC60   |
| BRANCH-PC-1   | 70   | 2001:DB8:CAFE:70::/64 | 2001:DB8:CAFE:70::AABB:CC70   |

---

## Link-Local Addresses

Each interface automatically generates a link-local address (`FE80::/10`) using EUI-64 from the MAC address.  
These are used for neighbor discovery (NDP) and OSPF/routing protocol peering.

| Device       | Interface | Link-Local (auto)     |
|--------------|-----------|-----------------------|
| HQ-ROUTER    | Gi0/0/2   | FE80::1 (simplified)  |
| BRANCH-ROUTER| Gi0/0     | FE80::2 (simplified)  |

---

## IPv6 Static Routes

```
! HQ-ROUTER — default IPv6 route to ISP
ipv6 route ::/0 GigabitEthernet0/0/0

! BRANCH-ROUTER — default IPv6 route learned via OSPFv3 or static
ipv6 route ::/0 2001:DB8:DEAD:1::1
```

---

## IPv6 Verification Commands

```bash
# Verify IPv6 interfaces
show ipv6 interface brief

# Verify IPv6 routing table
show ipv6 route

# Test IPv6 connectivity
ping ipv6 2001:DB8:CAFE:20::1

# Verify SLAAC on a host
show ipv6 interface GigabitEthernet0/0/1.10

# Verify neighbor discovery
show ipv6 neighbors
```

---

## Packet Tracer Compatibility Notes

- Packet Tracer supports IPv6 unicast routing with `ipv6 unicast-routing`
- SLAAC works on generic PCs in PT when the router sends RAs
- DHCPv6 stateless server can provide DNS information
- OSPFv3 for IPv6 is supported on PT routers (use `ipv6 router ospf 1`)
- EIGRPv6 is supported on PT but not used in this lab
- IPv6 ACLs are supported with `ipv6 access-list` syntax
