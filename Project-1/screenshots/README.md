# Screenshots
This directory is reserved for Packet Tracer screenshots.

## What to Capture

After building and testing the lab in Cisco Packet Tracer, add screenshots to this folder:

| Screenshot | Description |
|------------|-------------|
| `01-topology-overview.png`    | Full PT logical topology view |
| `02-vlan-verification.png`    | `show vlan brief` on HQ-ACCESS-SW1 |
| `03-trunk-verification.png`   | `show interfaces trunk` on HQ-CORE-SW |
| `04-ospf-neighbors.png`       | `show ip ospf neighbor` on HQ-ROUTER |
| `05-routing-table-hq.png`     | `show ip route` on HQ-ROUTER |
| `06-routing-table-branch.png` | `show ip route` on BRANCH-ROUTER (with O*E2 default) |
| `07-dhcp-bindings.png`        | `show ip dhcp binding` on HQ-ROUTER |
| `08-nat-translations.png`     | `show ip nat translations` |
| `09-etherchannel.png`         | `show etherchannel summary` |
| `10-stp-root.png`             | `show spanning-tree` on HQ-CORE-SW |
| `11-port-security.png`        | `show port-security` on HQ-ACCESS-SW1 |
| `12-acl-hit-counts.png`       | `show ip access-lists` with deny counters |
| `13-ssh-session.png`          | Successful SSH from MGMT-PC to HQ-ROUTER |
| `14-ping-it-to-branch.png`    | Ping from IT-PC-1 to BRANCH-PC-1 (success) |
| `15-ping-hr-finance-deny.png` | Ping from HR-PC-1 to Finance (failure - ACL) |

## How to Take Screenshots in PT

1. Run the command on the device CLI
2. Press **Ctrl+Shift+S** or use File → Export Screenshot (version dependent)
3. Or use Windows Snipping Tool / Snip & Sketch on the PT window
4. Save as PNG with the filename from the table above

> Tip: Resize the PT window to show CLI output clearly before screenshotting.
