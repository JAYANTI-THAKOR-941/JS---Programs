// ============================================================
// Central data store for the Enterprise Network Lab Dashboard
// All data is static — no live router connection
// ============================================================

export interface VlanEntry {
  id: number;
  name: string;
  subnet: string;
  gateway: string;
  dhcpRange: string;
  purpose: string;
  color: string;
  hosts: string[];
}

export interface DeviceEntry {
  name: string;
  type: 'router' | 'switch' | 'server' | 'pc';
  model: string;
  role: string;
  managementIp: string;
  location: 'hq' | 'branch' | 'isp';
  interfaces: { name: string; ip: string; description: string }[];
}

export interface ConfigFile {
  id: string;
  device: string;
  role: string;
  filename: string;
  content: string;
}

export interface TestCase {
  id: string;
  objective: string;
  conditions: string;
  commands: string;
  expected: string;
  actual: string;
  status: 'pass' | 'fail' | 'not-tested';
  troubleshooting: string;
}

export interface TroubleshootingScenario {
  id: string;
  title: string;
  symptom: string;
  diagnosticCommands: string;
  rootCause: string;
  fix: string;
  verification: string;
  category: string;
}

export interface AclPolicy {
  name: string;
  appliedOn: string;
  direction: string;
  type: 'extended' | 'standard';
  rules: { action: string; description: string; from: string; to: string }[];
  purpose: string;
}

// ──────────────────────────────────────────────────────────
// VLAN DATA
// ──────────────────────────────────────────────────────────
export const vlans: VlanEntry[] = [
  {
    id: 10,
    name: 'IT_DEPARTMENT',
    subnet: '192.168.10.0/24',
    gateway: '192.168.10.1',
    dhcpRange: '192.168.10.21 – 192.168.10.254',
    purpose: 'IT staff workstations — full inter-VLAN access; SSH management permitted',
    color: '#38bdf8',
    hosts: ['IT-PC-1', 'IT-PC-2', 'IT-PC-3'],
  },
  {
    id: 20,
    name: 'HR_DEPARTMENT',
    subnet: '192.168.20.0/24',
    gateway: '192.168.20.1',
    dhcpRange: '192.168.20.21 – 192.168.20.254',
    purpose: 'HR workstations — blocked from Finance; allowed to servers and internet',
    color: '#a78bfa',
    hosts: ['HR-PC-1', 'HR-PC-2'],
  },
  {
    id: 30,
    name: 'FINANCE_DEPARTMENT',
    subnet: '192.168.30.0/24',
    gateway: '192.168.30.1',
    dhcpRange: '192.168.30.21 – 192.168.30.254',
    purpose: 'Finance — isolated; only servers and MGMT accessible; no internet',
    color: '#fb923c',
    hosts: ['FIN-PC-1', 'FIN-PC-2'],
  },
  {
    id: 40,
    name: 'SERVER_FARM',
    subnet: '192.168.40.0/24',
    gateway: '192.168.40.1',
    dhcpRange: 'Static only — no DHCP pool',
    purpose: 'Internal servers: DHCP (.20), DNS (.21), HTTP (.22), FTP (.23)',
    color: '#22d3ee',
    hosts: ['DHCP-SERVER', 'DNS-SERVER', 'HTTP-SERVER', 'FTP-SERVER'],
  },
  {
    id: 50,
    name: 'MANAGEMENT',
    subnet: '192.168.50.0/24',
    gateway: '192.168.50.1',
    dhcpRange: 'Static only',
    purpose: 'Network device management SVIs; SSH access control via ACL',
    color: '#fbbf24',
    hosts: ['HQ-CORE-SW SVI', 'HQ-ACCESS-SW1 SVI', 'MGMT-PC'],
  },
  {
    id: 60,
    name: 'GUEST_NETWORK',
    subnet: '192.168.60.0/24',
    gateway: '192.168.60.1',
    dhcpRange: '192.168.60.11 – 192.168.60.254',
    purpose: 'Visitor/BYOD — internet only; all RFC1918 destinations blocked',
    color: '#6b7280',
    hosts: ['GUEST-PC-1'],
  },
  {
    id: 70,
    name: 'BRANCH_USERS',
    subnet: '192.168.70.0/24',
    gateway: '192.168.70.1',
    dhcpRange: '192.168.70.21 – 192.168.70.254',
    purpose: 'Branch office employees — OSPF-routed to HQ resources',
    color: '#34d399',
    hosts: ['BR-PC-1', 'BR-PC-2'],
  },
  {
    id: 80,
    name: 'BRANCH_MGMT',
    subnet: '192.168.80.0/24',
    gateway: '192.168.80.1',
    dhcpRange: 'Static only',
    purpose: 'Branch switch management SVI',
    color: '#f472b6',
    hosts: ['BRANCH-SW SVI'],
  },
  {
    id: 99,
    name: 'UNUSED_PARKING',
    subnet: 'N/A',
    gateway: 'N/A',
    dhcpRange: 'None',
    purpose: 'Security: all unused switchports placed here and shut down',
    color: '#374151',
    hosts: [],
  },
];

// ──────────────────────────────────────────────────────────
// DEVICE INVENTORY
// ──────────────────────────────────────────────────────────
export const devices: DeviceEntry[] = [
  {
    name: 'HQ-ROUTER',
    type: 'router',
    model: 'Cisco ISR 4321 (PT: Router-PT)',
    role: 'Edge Router, DHCP Server, NAT/PAT, OSPF',
    managementIp: '192.168.50.1',
    location: 'hq',
    interfaces: [
      { name: 'Gi0/0/0', ip: '203.0.113.2/30', description: 'WAN to ISP' },
      { name: 'Gi0/0/1', ip: 'Trunk', description: 'LAN trunk to HQ-CORE-SW' },
      { name: 'Gi0/0/1.10', ip: '192.168.10.1/24', description: 'VLAN 10 IT Gateway' },
      { name: 'Gi0/0/1.20', ip: '192.168.20.1/24', description: 'VLAN 20 HR Gateway' },
      { name: 'Gi0/0/1.30', ip: '192.168.30.1/24', description: 'VLAN 30 Finance Gateway' },
      { name: 'Gi0/0/1.40', ip: '192.168.40.1/24', description: 'VLAN 40 Servers Gateway' },
      { name: 'Gi0/0/1.50', ip: '192.168.50.1/24', description: 'VLAN 50 MGMT Gateway' },
      { name: 'Gi0/0/1.60', ip: '192.168.60.1/24', description: 'VLAN 60 Guest Gateway' },
      { name: 'Gi0/0/2', ip: '10.10.10.1/30', description: 'WAN to Branch Router' },
      { name: 'Loopback0', ip: '1.1.1.1/32', description: 'OSPF Router-ID' },
    ],
  },
  {
    name: 'BRANCH-ROUTER',
    type: 'router',
    model: 'Cisco ISR 2911 (PT: Router-PT)',
    role: 'Branch Edge Router, DHCP, OSPF',
    managementIp: '192.168.80.1',
    location: 'branch',
    interfaces: [
      { name: 'Gi0/0', ip: '10.10.10.2/30', description: 'WAN to HQ-ROUTER' },
      { name: 'Gi0/1.70', ip: '192.168.70.1/24', description: 'VLAN 70 Branch Users' },
      { name: 'Gi0/1.80', ip: '192.168.80.1/24', description: 'VLAN 80 Branch MGMT' },
      { name: 'Loopback0', ip: '2.2.2.2/32', description: 'OSPF Router-ID' },
    ],
  },
  {
    name: 'HQ-CORE-SW',
    type: 'switch',
    model: 'Cisco Catalyst 3560 (PT: 3560-24PS)',
    role: 'Core/Distribution Switch, STP Root, EtherChannel',
    managementIp: '192.168.50.2',
    location: 'hq',
    interfaces: [
      { name: 'Gi0/1', ip: 'Trunk', description: 'To HQ-ROUTER' },
      { name: 'Gi0/2', ip: 'Trunk', description: 'To HQ-ACCESS-SW2' },
      { name: 'Po1 (Fa0/23-24)', ip: 'LACP Trunk', description: 'EtherChannel to HQ-ACCESS-SW1' },
      { name: 'VLAN50 SVI', ip: '192.168.50.2/24', description: 'Management SVI' },
    ],
  },
  {
    name: 'HQ-ACCESS-SW1',
    type: 'switch',
    model: 'Cisco Catalyst 2960 (PT: 2960-24TT)',
    role: 'Access Switch — IT, HR, Finance, Guest VLANs',
    managementIp: '192.168.50.3',
    location: 'hq',
    interfaces: [
      { name: 'Fa0/1-3', ip: 'Access VLAN 10', description: 'IT PCs' },
      { name: 'Fa0/4-5', ip: 'Access VLAN 20', description: 'HR PCs' },
      { name: 'Fa0/6-7', ip: 'Access VLAN 30', description: 'Finance PCs' },
      { name: 'Fa0/8', ip: 'Access VLAN 60', description: 'Guest PC' },
      { name: 'Po1 (Fa0/23-24)', ip: 'LACP Trunk', description: 'EtherChannel to HQ-CORE-SW' },
    ],
  },
  {
    name: 'HQ-ACCESS-SW2',
    type: 'switch',
    model: 'Cisco Catalyst 2960 (PT: 2960-24TT)',
    role: 'Server Room Access Switch — VLAN 40',
    managementIp: '192.168.50.4',
    location: 'hq',
    interfaces: [
      { name: 'Fa0/1', ip: 'Access VLAN 40', description: 'DHCP Server' },
      { name: 'Fa0/2', ip: 'Access VLAN 40', description: 'DNS Server' },
      { name: 'Fa0/3', ip: 'Access VLAN 40', description: 'HTTP Server' },
      { name: 'Fa0/4', ip: 'Access VLAN 40', description: 'FTP Server' },
      { name: 'Gi0/1', ip: 'Trunk', description: 'To HQ-CORE-SW' },
    ],
  },
  {
    name: 'BRANCH-SW',
    type: 'switch',
    model: 'Cisco Catalyst 2960 (PT: 2960-24TT)',
    role: 'Branch Access Switch',
    managementIp: '192.168.80.2',
    location: 'branch',
    interfaces: [
      { name: 'Fa0/1-3', ip: 'Access VLAN 70', description: 'Branch PCs' },
      { name: 'Gi0/1', ip: 'Trunk', description: 'To BRANCH-ROUTER' },
    ],
  },
];

// ──────────────────────────────────────────────────────────
// TEST CASES
// ──────────────────────────────────────────────────────────
export const testCases: TestCase[] = [
  { id: 'TC-001', objective: 'IT intra-VLAN ping (IT-PC-1 → IT-PC-2)', conditions: 'Both PCs on VLAN 10, DHCP assigned', commands: 'ping 192.168.10.x from IT-PC-1', expected: '5/5 replies, 0% loss', actual: '', status: 'not-tested', troubleshooting: 'Check VLAN assignment: show vlan brief; verify DHCP lease; check STP port state' },
  { id: 'TC-002', objective: 'DHCP assignment — IT VLAN 10', conditions: 'DHCP pool VLAN10_IT configured', commands: 'PC → Desktop → IP Configuration → DHCP', expected: 'IP: 192.168.10.21+, GW: 192.168.10.1, DNS: 192.168.40.21', actual: '', status: 'not-tested', troubleshooting: 'Verify ip dhcp pool VLAN10_IT; check show ip dhcp binding; verify ip helper-address' },
  { id: 'TC-003', objective: 'Inter-VLAN routing — IT → HR permitted', conditions: 'IT_INBOUND ACL applied; Router-on-a-stick configured', commands: 'ping 192.168.20.21 from IT-PC-1', expected: '5/5 replies — IT has full access', actual: '', status: 'not-tested', troubleshooting: 'Check show ip route; verify trunk allowed VLANs; check ACL hit counts' },
  { id: 'TC-004', objective: 'ACL deny — HR cannot reach Finance', conditions: 'HR_INBOUND ACL applied inbound on Gi0/0/1.20', commands: 'ping 192.168.30.21 from HR-PC-1', expected: 'All 5 packets time out', actual: '', status: 'not-tested', troubleshooting: 'show ip access-lists HR_INBOUND — deny counter must increment' },
  { id: 'TC-005', objective: 'ACL deny — Guest cannot access internal', conditions: 'GUEST_INBOUND ACL applied on Gi0/0/1.60', commands: 'ping 192.168.10.21 from GUEST-PC-1', expected: 'Request timed out — blocked by ACL', actual: '', status: 'not-tested', troubleshooting: 'Verify ACL blocks 192.168.x.x; show ip access-lists GUEST_INBOUND' },
  { id: 'TC-006', objective: 'NAT/PAT — Guest internet access', conditions: 'NAT overload configured; GUEST_INBOUND permits external', commands: 'ping 203.0.113.1 from GUEST-PC-1', expected: '5/5 replies via NAT translation', actual: '', status: 'not-tested', troubleshooting: 'show ip nat translations; verify ip nat inside/outside' },
  { id: 'TC-007', objective: 'HQ to Branch connectivity via OSPF', conditions: 'OSPF area 0 on both routers; WAN link up', commands: 'ping 192.168.70.21 from IT-PC-1', expected: '5/5 replies via OSPF route', actual: '', status: 'not-tested', troubleshooting: 'show ip ospf neighbor on HQ-ROUTER; show ip route ospf' },
  { id: 'TC-008', objective: 'OSPF neighbor adjacency', conditions: 'OSPF process 1 on both routers', commands: 'show ip ospf neighbor on HQ-ROUTER', expected: 'BRANCH-ROUTER (2.2.2.2) in FULL state', actual: '', status: 'not-tested', troubleshooting: 'Check area IDs match; verify no passive-interface on WAN; check hello/dead timers' },
  { id: 'TC-009', objective: 'Routing table — OSPF routes present', conditions: 'OSPF adjacency established', commands: 'show ip route on HQ-ROUTER', expected: 'O entries for 192.168.70.0/24 and 192.168.80.0/24', actual: '', status: 'not-tested', troubleshooting: 'Check network statements in ospf config; verify wildcard masks' },
  { id: 'TC-010', objective: 'Default route propagation to Branch', conditions: 'default-information originate on HQ-ROUTER', commands: 'show ip route on BRANCH-ROUTER', expected: 'O*E2 0.0.0.0/0 via 10.10.10.1', actual: '', status: 'not-tested', troubleshooting: 'Verify default-information originate under router ospf 1 on HQ-ROUTER' },
  { id: 'TC-011', objective: 'SSH from MGMT VLAN to HQ-ROUTER', conditions: 'SSH v2 configured; RSA key generated', commands: 'ssh -l admin 192.168.50.1 from MGMT-PC', expected: 'SSH session established; login prompt', actual: '', status: 'not-tested', troubleshooting: 'show ip ssh; show crypto key mypubkey rsa; check VTY transport input ssh' },
  { id: 'TC-012', objective: 'SSH denied — Guest VLAN cannot SSH', conditions: 'SSH_MGMT_ACCESS ACL on VTY', commands: 'ssh -l admin 192.168.50.1 from GUEST-PC-1', expected: 'Connection refused / timeout', actual: '', status: 'not-tested', troubleshooting: 'show ip access-lists SSH_MGMT_ACCESS — deny counter increments' },
  { id: 'TC-013', objective: 'DNS name resolution', conditions: 'DNS-SERVER at 192.168.40.21 configured in PT', commands: 'ping www.entlab.local from IT-PC-1', expected: 'Resolves to 192.168.40.22 (HTTP-SERVER)', actual: '', status: 'not-tested', troubleshooting: 'Verify DNS server configured in PT; check DHCP option dns-server' },
  { id: 'TC-014', objective: 'HTTP server access', conditions: 'HTTP-SERVER running HTTP service in PT', commands: 'Web Browser → http://192.168.40.22', expected: 'HTTP 200 OK — default page displayed', actual: '', status: 'not-tested', troubleshooting: 'Verify HTTP service enabled on Server-PT; check routing and ACLs' },
  { id: 'TC-015', objective: 'Trunk verification on HQ-CORE-SW', conditions: 'Trunk ports configured; VLANs created', commands: 'show interfaces trunk on HQ-CORE-SW', expected: 'Gi0/1, Gi0/2, Po1 show as trunk; VLANs 10-60 active', actual: '', status: 'not-tested', troubleshooting: 'Check show vlan brief; verify switchport trunk allowed vlan' },
  { id: 'TC-016', objective: 'VLAN membership on HQ-ACCESS-SW1', conditions: 'VLANs created and ports assigned', commands: 'show vlan brief on HQ-ACCESS-SW1', expected: 'Fa0/1-3 in VLAN10; Fa0/4-5 in VLAN20; Fa0/6-7 in VLAN30; Fa0/8 in VLAN60', actual: '', status: 'not-tested', troubleshooting: 'If port in VLAN1: run switchport access vlan [id] on the port' },
  { id: 'TC-017', objective: 'Port security violation test', conditions: 'Fa0/6 max 1 MAC, violation=shutdown', commands: 'Connect 2nd PC to Fa0/6; show port-security interface Fa0/6', expected: 'Port enters err-disabled state; violation counter increments', actual: '', status: 'not-tested', troubleshooting: 'Recovery: interface Fa0/6 → shutdown → no shutdown' },
  { id: 'TC-018', objective: 'STP root bridge verification', conditions: 'STP PVST+; priority 4096 on HQ-CORE-SW', commands: 'show spanning-tree on HQ-CORE-SW', expected: '"This bridge is the root" for all VLANs', actual: '', status: 'not-tested', troubleshooting: 'Lower priority value wins. Check show spanning-tree vlan 10 detail' },
  { id: 'TC-019', objective: 'EtherChannel LACP verification', conditions: 'LACP active/passive on Fa0/23-24', commands: 'show etherchannel summary on HQ-CORE-SW', expected: 'Po1(SU) — S=Layer2, U=in use; Fa0/23-24 bundled', actual: '', status: 'not-tested', troubleshooting: 'show lacp neighbor; verify speed/duplex/VLAN config matches on both ends' },
  { id: 'TC-020', objective: 'IPv6 connectivity test', conditions: 'IPv6 unicast-routing enabled; addresses assigned', commands: 'ping ipv6 2001:DB8:CAFE:20::1 from HQ-ROUTER', expected: '5/5 IPv6 ping replies', actual: '', status: 'not-tested', troubleshooting: 'show ipv6 interface brief; verify ipv6 unicast-routing is enabled' },
  { id: 'TC-021', objective: 'Link failure — OSPF route withdrawal', conditions: 'OSPF running normally; branch reachable', commands: 'shutdown Gi0/0/2 on HQ-ROUTER; show ip route', expected: 'Branch subnets disappear from routing table', actual: '', status: 'not-tested', troubleshooting: 'After no shutdown, OSPF re-establishes within 10s (hello/dead timers)' },
  { id: 'TC-022', objective: 'Finance cannot access internet', conditions: 'FINANCE_INBOUND ACL with deny any at end', commands: 'ping 203.0.113.1 from FIN-PC-1', expected: 'Request timed out', actual: '', status: 'not-tested', troubleshooting: 'show ip access-lists FINANCE_INBOUND — verify deny any counter' },
];

// ──────────────────────────────────────────────────────────
// TROUBLESHOOTING SCENARIOS
// ──────────────────────────────────────────────────────────
export const troubleshootingScenarios: TroubleshootingScenario[] = [
  { id: 'TS-001', title: 'Incorrect IP Address on Sub-interface', category: 'IP Addressing', symptom: 'VLAN 10 users cannot access any other VLAN; pings to gateway fail', diagnosticCommands: 'show ip interface brief\nshow running-config | section interface GigabitEthernet0/0/1.10', rootCause: 'Gi0/0/1.10 configured with wrong IP (192.168.1.1 instead of 192.168.10.1)', fix: 'interface GigabitEthernet0/0/1.10\n ip address 192.168.10.1 255.255.255.0\nexit', verification: 'show ip interface Gi0/0/1.10\nping 192.168.10.1' },
  { id: 'TS-002', title: 'Wrong Subnet Mask in DHCP Pool', category: 'DHCP', symptom: 'DHCP clients receive IP but cannot communicate outside subnet; gateway unreachable', diagnosticCommands: 'show ip dhcp pool VLAN10_IT\nshow running-config | section ip dhcp pool', rootCause: 'DHCP pool configured with /25 mask instead of /24', fix: 'no ip dhcp pool VLAN10_IT\nip dhcp pool VLAN10_IT\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 192.168.40.21\n lease 1\nexit', verification: 'show ip dhcp pool VLAN10_IT\n(Renew DHCP on client and verify /24 mask)' },
  { id: 'TS-003', title: 'Missing Default Gateway on PC', category: 'IP Addressing', symptom: 'Intra-VLAN pings work; cross-VLAN and gateway pings fail', diagnosticCommands: 'ipconfig /all (on PC)\nping 192.168.10.1\nping 192.168.20.1', rootCause: 'PC statically configured without a default gateway entry', fix: 'PC → Desktop → IP Configuration → Set Default Gateway to 192.168.10.1\n(Or enable DHCP on the PC)', verification: 'ipconfig /all — shows gateway 192.168.10.1\nping 192.168.20.1 — succeeds' },
  { id: 'TS-004', title: 'Shutdown Interface — OSPF Neighbor Down', category: 'OSPF / Routing', symptom: 'Branch PCs cannot reach HQ; show ip ospf neighbor shows no neighbors', diagnosticCommands: 'show ip interface brief\nshow ip ospf neighbor\nshow interface GigabitEthernet0/0/2', rootCause: 'GigabitEthernet0/0/2 on HQ-ROUTER was accidentally shut down', fix: 'interface GigabitEthernet0/0/2\n no shutdown\nexit', verification: 'show ip interface brief — Gi0/0/2 Up/Up\nshow ip ospf neighbor — 2.2.2.2 in FULL state' },
  { id: 'TS-005', title: 'Missing VLAN in Database', category: 'VLANs', symptom: 'Finance ports show as inactive; Finance PCs cannot get IP or ping anything', diagnosticCommands: 'show vlan brief\nshow interfaces FastEthernet0/6 switchport', rootCause: 'VLAN 30 was never created in the VLAN database before port assignment', fix: 'vlan 30\n name FINANCE_DEPARTMENT\nexit', verification: 'show vlan brief — VLAN 30 shows active with Fa0/6-7 assigned' },
  { id: 'TS-006', title: 'Uplink Port in Access Mode Instead of Trunk', category: 'Switching', symptom: 'PCs on different VLANs cannot communicate across switches; only VLAN 10 traffic passes', diagnosticCommands: 'show interfaces GigabitEthernet0/1 switchport\nshow interfaces trunk', rootCause: 'HQ-CORE-SW uplink configured as access port (VLAN 10 only)', fix: 'interface GigabitEthernet0/1\n switchport mode trunk\n switchport trunk native vlan 50\n switchport trunk allowed vlan 10,20,30,40,50,60\nexit', verification: 'show interfaces trunk — Gi0/1 shows trunk with all VLANs active' },
  { id: 'TS-007', title: 'Native VLAN Mismatch on Trunk', category: 'Switching', symptom: 'CDP: %NATIVE_VLAN_MISMATCH warning; intermittent VLAN communication failures', diagnosticCommands: 'show interfaces trunk\nshow interfaces GigabitEthernet0/1 trunk', rootCause: 'HQ-CORE-SW native VLAN 50; HQ-ACCESS-SW1 native VLAN 1 (default)', fix: 'interface Port-channel 1\n switchport trunk native vlan 50\nexit\ninterface range FastEthernet0/23-24\n switchport trunk native vlan 50\nexit', verification: 'show interfaces trunk — both sides show Native VLAN 50; CDP warning disappears' },
  { id: 'TS-008', title: 'Missing DHCP Pool — APIPA Addresses', category: 'DHCP', symptom: 'HR PCs show 169.254.x.x APIPA addresses; show ip dhcp binding shows no HR entries', diagnosticCommands: 'show ip dhcp pool\nshow ip dhcp binding\nshow running-config | section dhcp', rootCause: 'DHCP pool for VLAN 20 never created on HQ-ROUTER', fix: 'ip dhcp excluded-address 192.168.20.1 192.168.20.20\nip dhcp pool VLAN20_HR\n network 192.168.20.0 255.255.255.0\n default-router 192.168.20.1\n dns-server 192.168.40.21\n domain-name hr.entlab.local\n lease 1\nexit', verification: 'show ip dhcp pool VLAN20_HR\n(Renew DHCP on HR-PC-1 — should get 192.168.20.21+)' },
  { id: 'TS-009', title: 'Missing OSPF Network Advertisement', category: 'OSPF / Routing', symptom: 'Branch cannot reach 192.168.10.0/24 (IT VLAN); no route in BRANCH-ROUTER routing table', diagnosticCommands: 'show ip ospf\nshow ip ospf database\nshow running-config | section router ospf', rootCause: 'IT subnet 192.168.10.0/24 missing from OSPF network statement on HQ-ROUTER', fix: 'router ospf 1\n network 192.168.10.0 0.0.0.255 area 0\nexit', verification: 'show ip route ospf on BRANCH-ROUTER — O 192.168.10.0/24 via 10.10.10.1 present' },
  { id: 'TS-010', title: 'Incorrect Wildcard Mask in OSPF', category: 'OSPF / Routing', symptom: 'Some subnets reachable from branch; others not; inconsistent routing', diagnosticCommands: 'show ip ospf database network\nshow running-config | section router ospf', rootCause: 'Wildcard /32 (0.0.0.0) used instead of /24 (0.0.0.255) — only router IP matched', fix: 'router ospf 1\n no network 192.168.10.1 0.0.0.0 area 0\n network 192.168.10.0 0.0.0.255 area 0\nexit', verification: 'show ip ospf database\nshow ip route ospf on BRANCH-ROUTER — correct subnet visible' },
  { id: 'TS-011', title: 'Incorrect ACL Rule Order', category: 'Security / ACL', symptom: 'Finance PCs can reach HR despite FINANCE_INBOUND ACL; deny counter stays at 0', diagnosticCommands: 'show ip access-lists FINANCE_INBOUND\nshow running-config | section access-list', rootCause: 'permit any rule placed before deny Finance→HR; first match wins so deny never reached', fix: 'no ip access-list extended FINANCE_INBOUND\nip access-list extended FINANCE_INBOUND\n deny ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255\n deny ip 192.168.30.0 0.0.0.255 192.168.60.0 0.0.0.255\n permit ip 192.168.30.0 0.0.0.255 192.168.40.0 0.0.0.255\n permit ip 192.168.30.0 0.0.0.255 192.168.50.0 0.0.0.255\n deny ip 192.168.30.0 0.0.0.255 any\nexit', verification: 'show ip access-lists FINANCE_INBOUND — deny counter increments on HR ping' },
  { id: 'TS-012', title: 'Missing NAT Outside on WAN Interface', category: 'NAT', symptom: 'Internal hosts cannot reach ISP; show ip nat translations empty', diagnosticCommands: 'show ip nat translations\nshow ip nat statistics\nshow running-config | section interface GigabitEthernet0/0/0', rootCause: 'ip nat outside not applied to Gi0/0/0 WAN interface', fix: 'interface GigabitEthernet0/0/0\n ip nat outside\nexit', verification: 'ping 203.0.113.1 source 192.168.10.1\nshow ip nat translations — active translation entry appears' },
  { id: 'TS-013', title: 'Missing Default Route to ISP', category: 'IP Addressing', symptom: 'Internal traffic works; no traffic reaches ISP or internet; no S* in routing table', diagnosticCommands: 'show ip route\nshow running-config | section ip route', rootCause: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1 never configured on HQ-ROUTER', fix: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', verification: 'show ip route — S* 0.0.0.0/0 via 203.0.113.1 appears\nping 203.0.113.1 succeeds' },
  { id: 'TS-014', title: 'Incorrect DNS Server in DHCP Pool', category: 'DHCP', symptom: 'Ping by IP works; ping by hostname fails; "Host not found" error', diagnosticCommands: 'show ip dhcp pool VLAN10_IT\nipconfig /all (on client)', rootCause: 'DHCP pool configured with external DNS (8.8.8.8) — does not resolve internal names', fix: 'no ip dhcp pool VLAN10_IT\nip dhcp pool VLAN10_IT\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 192.168.40.21\n domain-name it.entlab.local\n lease 1\nexit', verification: 'show ip dhcp pool — dns-server 192.168.40.21\nping www.entlab.local resolves and pings' },
  { id: 'TS-015', title: 'Port Security Violation — Err-Disabled Port', category: 'Security', symptom: 'Finance PC-1 suddenly stops communicating; show interfaces Fa0/6 shows err-disabled', diagnosticCommands: 'show port-security\nshow port-security interface FastEthernet0/6\nshow interfaces FastEthernet0/6 status', rootCause: 'Second device connected to Fa0/6 triggered shutdown violation mode', fix: '! Remove unauthorized device first\ninterface FastEthernet0/6\n shutdown\nexit\ninterface FastEthernet0/6\n no shutdown\nexit', verification: 'show interfaces FastEthernet0/6 status — Connected, not err-disabled\nshow port-security interface FastEthernet0/6' },
];

// ──────────────────────────────────────────────────────────
// ACL POLICIES
// ──────────────────────────────────────────────────────────
export const aclPolicies: AclPolicy[] = [
  { name: 'IT_INBOUND', appliedOn: 'HQ-ROUTER Gi0/0/1.10', direction: 'inbound', type: 'extended', purpose: 'IT department has full unrestricted network access', rules: [{ action: 'permit', description: 'IT full access', from: '192.168.10.0/24', to: 'any' }, { action: 'deny (implicit)', description: 'Implicit deny all', from: 'any', to: 'any' }] },
  { name: 'HR_INBOUND', appliedOn: 'HQ-ROUTER Gi0/0/1.20', direction: 'inbound', type: 'extended', purpose: 'HR blocked from Finance; all other destinations permitted', rules: [{ action: 'deny', description: 'Block HR → Finance', from: '192.168.20.0/24', to: '192.168.30.0/24' }, { action: 'permit', description: 'Allow HR → everything else', from: '192.168.20.0/24', to: 'any' }, { action: 'deny (implicit)', description: 'Implicit deny all', from: 'any', to: 'any' }] },
  { name: 'FINANCE_INBOUND', appliedOn: 'HQ-ROUTER Gi0/0/1.30', direction: 'inbound', type: 'extended', purpose: 'Finance isolated — servers and MGMT only; no HR, guest, or internet', rules: [{ action: 'deny', description: 'Block Finance → HR', from: '192.168.30.0/24', to: '192.168.20.0/24' }, { action: 'deny', description: 'Block Finance → Guest', from: '192.168.30.0/24', to: '192.168.60.0/24' }, { action: 'permit', description: 'Allow Finance → Servers', from: '192.168.30.0/24', to: '192.168.40.0/24' }, { action: 'permit', description: 'Allow Finance → MGMT', from: '192.168.30.0/24', to: '192.168.50.0/24' }, { action: 'deny', description: 'Block Finance → everything else', from: '192.168.30.0/24', to: 'any' }] },
  { name: 'GUEST_INBOUND', appliedOn: 'HQ-ROUTER Gi0/0/1.60', direction: 'inbound', type: 'extended', purpose: 'Guest can only reach internet (post-NAT); all RFC1918 blocked', rules: [{ action: 'deny', description: 'Block Guest → 10.0.0.0/8', from: '192.168.60.0/24', to: '10.0.0.0/8' }, { action: 'deny', description: 'Block Guest → 172.16.0.0/12', from: '192.168.60.0/24', to: '172.16.0.0/12' }, { action: 'deny', description: 'Block Guest → 192.168.0.0/16', from: '192.168.60.0/24', to: '192.168.0.0/16' }, { action: 'permit', description: 'Allow Guest → public internet', from: '192.168.60.0/24', to: 'any (public)' }] },
  { name: 'SSH_MGMT_ACCESS', appliedOn: 'All device VTY lines 0-4', direction: 'inbound (access-class)', type: 'standard', purpose: 'Only MGMT VLAN and IT VLAN can SSH to network devices', rules: [{ action: 'permit', description: 'Allow Management VLAN', from: '192.168.50.0/24', to: 'VTY (device)' }, { action: 'permit', description: 'Allow IT VLAN', from: '192.168.10.0/24', to: 'VTY (device)' }, { action: 'deny + log', description: 'Block and log all others', from: 'any', to: 'VTY (device)' }] },
];

// ──────────────────────────────────────────────────────────
// CONFIG FILES (summaries for the UI — full text in /configs/)
// ──────────────────────────────────────────────────────────
export const configFiles: ConfigFile[] = [
  {
    id: 'hq-router',
    device: 'HQ-ROUTER',
    role: 'Headquarters Edge Router',
    filename: 'hq-router.txt',
    content: `hostname HQ-ROUTER
enable secret Str0ng$ecret2024
service password-encryption
no ip domain-lookup

! SSH v2 Configuration
ip domain-name entlab.local
crypto key generate rsa modulus 2048
ip ssh version 2
username admin privilege 15 secret Adm!n$ecure2024

! Sub-interfaces (Router-on-a-Stick)
interface GigabitEthernet0/0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
 ip helper-address 192.168.40.20
 ip access-group IT_INBOUND in

interface GigabitEthernet0/0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
 ip helper-address 192.168.40.20
 ip access-group HR_INBOUND in

! ... (see full config in /configs/hq-router.txt)

! OSPF
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.255 area 0
 network 192.168.20.0 0.0.0.255 area 0
 network 10.10.10.0 0.0.0.3 area 0
 default-information originate

! NAT/PAT
ip nat inside source list NAT_INSIDE_SOURCES interface GigabitEthernet0/0/0 overload

! Default Route
ip route 0.0.0.0 0.0.0.0 203.0.113.1

end
write memory`,
  },
  {
    id: 'branch-router',
    device: 'BRANCH-ROUTER',
    role: 'Branch Office Edge Router',
    filename: 'branch-router.txt',
    content: `hostname BRANCH-ROUTER
enable secret Str0ng$ecret2024
service password-encryption

ip domain-name branch.entlab.local
crypto key generate rsa modulus 2048
ip ssh version 2
username admin privilege 15 secret Adm!n$ecure2024

interface GigabitEthernet0/0
 description WAN_TO_HQ_ROUTER
 ip address 10.10.10.2 255.255.255.252
 no shutdown

interface GigabitEthernet0/1.70
 encapsulation dot1Q 70
 ip address 192.168.70.1 255.255.255.0
 ip helper-address 192.168.40.20

interface GigabitEthernet0/1.80
 encapsulation dot1Q 80
 ip address 192.168.80.1 255.255.255.0

! OSPF
router ospf 1
 router-id 2.2.2.2
 network 10.10.10.0 0.0.0.3 area 0
 network 192.168.70.0 0.0.0.255 area 0
 network 192.168.80.0 0.0.0.255 area 0

end
write memory`,
  },
  {
    id: 'core-switch',
    device: 'HQ-CORE-SW',
    role: 'HQ Core / Distribution Switch',
    filename: 'core-switch.txt',
    content: `hostname HQ-CORE-SW
enable secret Str0ng$ecret2024
service password-encryption

! SSH
ip domain-name entlab.local
crypto key generate rsa modulus 2048
ip ssh version 2

! VLANs
vlan 10
 name IT_DEPARTMENT
vlan 20
 name HR_DEPARTMENT
vlan 30
 name FINANCE_DEPARTMENT
vlan 40
 name SERVER_FARM
vlan 50
 name MANAGEMENT
vlan 60
 name GUEST_NETWORK
vlan 99
 name UNUSED_PARKING

! STP Root for all VLANs
spanning-tree mode pvst
spanning-tree vlan 10,20,30,40,50,60 priority 4096

! EtherChannel (LACP) to HQ-ACCESS-SW1
interface range FastEthernet0/23 - 24
 channel-group 1 mode active

interface Port-channel 1
 switchport mode trunk
 switchport trunk native vlan 50
 switchport trunk allowed vlan 10,20,30,40,50,60

! Management SVI
interface vlan 50
 ip address 192.168.50.2 255.255.255.0
 no shutdown

ip default-gateway 192.168.50.1

end
write memory`,
  },
  {
    id: 'access-switch',
    device: 'HQ-ACCESS-SW1',
    role: 'HQ Access Switch — IT/HR/Finance/Guest',
    filename: 'access-switch.txt',
    content: `hostname HQ-ACCESS-SW1
enable secret Str0ng$ecret2024

! VLAN Creation
vlan 10
 name IT_DEPARTMENT
vlan 20
 name HR_DEPARTMENT
vlan 30
 name FINANCE_DEPARTMENT
vlan 50
 name MANAGEMENT
vlan 60
 name GUEST_NETWORK
vlan 99
 name UNUSED_PARKING

! IT Access Ports with Port Security
interface range FastEthernet0/1 - 3
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation restrict

! Finance Ports — strict port security
interface range FastEthernet0/6 - 7
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
 spanning-tree bpduguard enable
 switchport port-security
 switchport port-security maximum 1
 switchport port-security violation shutdown

! Unused ports parked in VLAN 99
interface range FastEthernet0/9 - 22
 switchport access vlan 99
 shutdown

! EtherChannel uplink (LACP passive)
interface range FastEthernet0/23 - 24
 channel-group 1 mode passive

interface Port-channel 1
 switchport mode trunk
 switchport trunk native vlan 50
 switchport trunk allowed vlan 10,20,30,50,60

interface vlan 50
 ip address 192.168.50.3 255.255.255.0
 no shutdown

ip default-gateway 192.168.50.1
end
write memory`,
  },
];
