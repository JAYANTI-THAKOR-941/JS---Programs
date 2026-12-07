# CCNA Interview Questions & Answers
## Enterprise Network Infrastructure & Security Lab

---

> These questions are directly relevant to skills demonstrated in this lab.
> Use them for CCNA exam preparation and networking job interviews.

---

## Section 1: VLANs & Switching

**Q1: What is a VLAN and why do we use them?**
> A VLAN (Virtual LAN) is a logical segmentation of a physical network at Layer 2. VLANs allow devices in different physical locations to communicate as if they were on the same LAN, and devices on the same switch to be logically separated. Benefits: security isolation, reduced broadcast domains, improved performance, simplified management.

**Q2: What is 802.1Q trunking and what is the native VLAN?**
> 802.1Q is the IEEE standard for VLAN tagging on trunk links. Each frame is tagged with a 4-byte header containing the VLAN ID. The **native VLAN** is the one VLAN whose frames are sent untagged on a trunk. By default it is VLAN 1. Best practice: change the native VLAN to a dedicated management VLAN (not VLAN 1) to prevent VLAN hopping attacks.

**Q3: What is router-on-a-stick and what are its limitations?**
> Router-on-a-stick is a method of inter-VLAN routing using a single physical interface with multiple sub-interfaces, each tagged with a different VLAN (encapsulation dot1Q). **Limitation:** all inter-VLAN traffic must traverse the single physical link to the router — creates a bottleneck. A Layer 3 switch with SVIs is preferred in production.

**Q4: How does Spanning Tree Protocol (STP) prevent loops?**
> STP (IEEE 802.1D) prevents loops by electing a root bridge (lowest bridge priority, then lowest MAC), then calculating the shortest path from all other bridges to the root using port states: Blocking, Listening, Learning, Forwarding. Redundant links are placed in Blocking state. PVST+ runs a separate instance per VLAN.

**Q5: What is EtherChannel and which protocols support it?**
> EtherChannel bundles multiple physical links into a single logical link to increase bandwidth and provide redundancy. Protocols: **LACP** (IEEE 802.3ad — open standard, active/passive modes) and **PAgP** (Cisco proprietary — desirable/auto modes). Requirements: same speed, duplex, VLAN membership, and trunk config on all member ports.

---

## Section 2: IP Addressing & Subnetting

**Q6: A company has 192.168.50.0/24 with 4 departments needing ~50 hosts each. Subnet it.**
> Use /26 (64 addresses, 62 usable) per subnet:
> - 192.168.50.0/26 (hosts .1–.62, broadcast .63)
> - 192.168.50.64/26 (hosts .65–.126, broadcast .127)
> - 192.168.50.128/26 (hosts .129–.190, broadcast .191)
> - 192.168.50.192/26 (hosts .193–.254, broadcast .255)

**Q7: What is the wildcard mask for 192.168.10.0/24?**
> Wildcard mask = 255.255.255.255 − subnet mask = 255.255.255.255 − 255.255.255.0 = **0.0.0.255**

**Q8: What is the difference between a /30 and /31 subnet for point-to-point links?**
> /30 has 4 addresses (2 usable hosts + network + broadcast) — traditional P2P link. /31 (RFC 3021) has 2 addresses, both usable as host addresses — no broadcast — used by some Cisco devices for P2P links to save address space.

---

## Section 3: OSPF

**Q9: What is OSPF and what are its key features?**
> OSPF (Open Shortest Path First) is a link-state routing protocol (RFC 2328). Key features: uses Dijkstra's SPF algorithm, converges rapidly, uses areas (Area 0 = backbone), classless (supports VLSM/CIDR), uses cost as metric (based on bandwidth), sends Hello packets for neighbor discovery.

**Q10: What is the OSPF router ID and how is it selected?**
> The OSPF Router-ID (RID) uniquely identifies an OSPF router. Selection priority: 1) manually configured (`router-id x.x.x.x`), 2) highest loopback IP, 3) highest physical interface IP. Best practice: always configure manually via Loopback for stability.

**Q11: What causes OSPF neighbors to not form adjacency?**
> Common causes:
> - Area ID mismatch
> - Hello/Dead timer mismatch
> - Authentication mismatch
> - Subnet mask mismatch on shared segment
> - `passive-interface` configured on the link
> - ACL blocking OSPF multicast (224.0.0.5/6)
> - Network type mismatch (point-to-point vs broadcast)

**Q12: What is `default-information originate` in OSPF?**
> This command on HQ-ROUTER tells OSPF to redistribute the default route (0.0.0.0/0) into the OSPF domain. Branch-ROUTER learns this as an `O*E2` route, meaning it uses HQ-ROUTER as the exit point for internet traffic.

---

## Section 4: NAT & DHCP

**Q13: What is the difference between static NAT, dynamic NAT, and PAT?**
> - **Static NAT:** 1:1 mapping — one private IP to one public IP. Used for servers.
> - **Dynamic NAT:** Pool of public IPs assigned on demand — limited scalability.
> - **PAT (NAT Overload):** Many private IPs → one public IP, differentiated by source port number. Most common in home/enterprise routers.

**Q14: What does `ip helper-address` do?**
> Converts DHCP broadcast packets (which don't cross router interfaces) into unicast packets forwarded to the specified DHCP server IP. Configured on the router sub-interface facing the DHCP client's subnet.

**Q15: What is an APIPA address and what does it indicate?**
> APIPA (Automatic Private IP Addressing) is the 169.254.0.0/16 range. A client receives this when DHCP fails (no server reachable, or pool exhausted). It indicates a DHCP failure — check the pool, ip helper-address, and network connectivity.

---

## Section 5: ACLs & Security

**Q16: What is the difference between standard and extended ACLs?**
> - **Standard ACL:** Filters based on source IP only. Numbered 1–99, 1300–1999. Placed **close to the destination**.
> - **Extended ACL:** Filters on source IP, destination IP, protocol, port. Numbered 100–199, 2000–2699. Placed **close to the source** to prevent unnecessary traffic traversal.

**Q17: What is the implicit deny in an ACL?**
> Every Cisco IOS ACL ends with an invisible `deny any any` rule. Any packet not matched by an explicit permit is silently dropped. Always verify with `show ip access-lists` — check if traffic you expect to pass has a matching hit counter.

**Q18: If an ACL is blocking OSPF, what would you check?**
> OSPF uses multicast addresses 224.0.0.5 (AllSPFRouters) and 224.0.0.6 (AllDRRouters). If an ACL is applied on an OSPF-enabled interface, verify it explicitly permits these addresses, or permits `ip ospf` traffic. The implicit deny could break OSPF adjacency.

**Q19: What is port security and what are the three violation modes?**
> Port security limits which MAC addresses can communicate on a switch port.
> - `protect`: Drops frames from unknown MACs; no notification
> - `restrict`: Drops frames + increments violation counter + syslog
> - `shutdown`: Places port in err-disabled state immediately (most secure)

**Q20: How do you recover a port from err-disabled state?**
> Remove the offending device, then:
> ```
> interface FastEthernetX/Y
>  shutdown
> exit
> interface FastEthernetX/Y
>  no shutdown
> ```
> Or configure `errdisable recovery cause psecure-violation` for automatic recovery.

---

## Section 6: IPv6

**Q21: What is SLAAC and how does it work?**
> SLAAC (Stateless Address Auto-Configuration, RFC 4862) allows hosts to auto-configure IPv6 addresses without a DHCP server. The router sends Router Advertisement (RA) messages with the /64 prefix. Hosts combine the prefix with a self-generated 64-bit Interface ID (from MAC via EUI-64 or random) to form a full /128 address.

**Q22: What is the difference between link-local and global unicast IPv6 addresses?**
> - **Link-local (FE80::/10):** Automatically generated on every IPv6 interface; not routable; used for neighbor discovery and routing protocol peering.
> - **Global unicast (2000::/3):** Globally routable addresses assigned by ISPs; equivalent to public IPv4 addresses.

---

## Section 7: Troubleshooting

**Q23: A user can ping within their VLAN but not to the gateway. What do you check?**
> 1. Is the gateway IP correct? (`ipconfig /all` on PC)
> 2. Is the router sub-interface up? (`show ip interface brief`)
> 3. Is the trunk carrying that VLAN? (`show interfaces trunk`)
> 4. Is there an ACL blocking the traffic? (`show ip access-lists`)
> 5. Is the router sub-interface `encapsulation dot1Q` correct?

**Q24: OSPF neighbor shows in INIT state instead of FULL. Why?**
> INIT means hello received but the router's own RID is not in the neighbor's hello packet. Causes: area mismatch, authentication mismatch, hello/dead timer mismatch, or the neighbor has a passive-interface configured.

**Q25: You apply an ACL and now all traffic is blocked. What happened?**
> Most likely the ACL has no `permit` statement that matches the desired traffic, so the implicit `deny any any` blocks everything. Check `show ip access-lists` for zero hit counts on the permit rule, and verify the source/destination addresses and wildcard masks are correct.

---

## Section 8: Design & Best Practices

**Q26: Why should VLAN 1 NOT be used as the native VLAN?**
> VLAN 1 is the default native VLAN on all Cisco switches. An attacker could perform a **VLAN hopping attack** by sending double-tagged frames with VLAN 1 as the outer tag to reach other VLANs. Using a dedicated native VLAN (like VLAN 50/MGMT) eliminates this risk.

**Q27: Why use a Loopback interface for the OSPF router-ID?**
> Loopback interfaces never go down (unlike physical interfaces). Using a loopback for the OSPF RID ensures stable adjacency — if a physical interface fails, the RID doesn't change and OSPF doesn't reset its router-ID, preventing unnecessary SPF recalculation.

**Q28: What is the purpose of BPDUGuard?**
> BPDUGuard is applied to PortFast-enabled access ports. If a BPDU (Bridge Protocol Data Unit) is received on that port, it means someone connected a switch, which could cause an STP loop. BPDUGuard immediately err-disables the port, preventing the rogue switch from participating in STP.

**Q29: What is the difference between `passive-interface` and `no passive-interface` in OSPF?**
> `passive-interface default` stops OSPF from sending hello packets on ALL interfaces, then `no passive-interface [int]` selectively re-enables OSPF hellos only on interfaces where we want OSPF neighbors. This is a best practice — prevents OSPF hellos leaking out of access ports toward end hosts.

**Q30: What is the difference between `copy run start` and `write memory`?**
> Both commands save the running configuration to NVRAM (startup-config). They are functionally equivalent. `write memory` is the older syntax; `copy running-config startup-config` is the IOS standard. Both prevent configuration loss on device reload.
