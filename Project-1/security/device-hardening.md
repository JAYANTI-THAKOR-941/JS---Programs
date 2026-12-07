# Device Hardening Guide
## Enterprise Network Infrastructure & Security Lab

---

## Hardening Philosophy

Every network device must be secured at the control, management, and data plane levels.  
This guide covers the hardening applied to all routers and switches in the lab.  
The same principles apply to production Cisco IOS environments.

---

## 1. Password and Authentication Security

### Enable Secret vs. Enable Password

Always use `enable secret` (MD5 hash) instead of `enable password` (weak encryption):

```
! Correct — MD5 hashed
enable secret Str0ng$ecret2024

! NEVER use this alone
! enable password (Type-7 easily reversible)
```

### Service Password Encryption

Encrypts all Type-0 plaintext passwords in running-config:

```
service password-encryption
```

> Note: This provides Type-7 (Vigenère cipher) — very weak. Use `enable secret` and `username secret` for critical accounts.

### Local User Accounts with Privilege Levels

```
username admin    privilege 15 secret Adm!n$ecure2024
username netops   privilege 5  secret N3t0ps$ecure!
username readonly privilege 1  secret R3ad0nly!23
```

| Privilege Level | Access Description                     |
|-----------------|----------------------------------------|
| 15              | Full exec mode — all commands          |
| 5               | Partial — show commands, no config     |
| 1               | User exec only — ping, show version    |

---

## 2. SSH Version 2 Configuration

Never use Telnet in a production environment — all credentials are sent in plaintext.

```
! Required for SSH
ip domain-name entlab.local
crypto key generate rsa modulus 2048

! Force SSH v2 only
ip ssh version 2
ip ssh time-out 60
ip ssh authentication-retries 3

! Restrict VTY to SSH only
line vty 0 4
 transport input ssh
 login local
 exec-timeout 10 0
exit
```

**Why 2048-bit RSA?**  
SSH v2 requires RSA keys ≥ 768 bits. 2048 bits is the current recommended minimum for security.

---

## 3. Console and AUX Line Hardening

```
line console 0
 logging synchronous         ! Prevents log messages interrupting typing
 exec-timeout 5 0            ! Auto-logout after 5 minutes idle
 login local                 ! Use local user database
exit

line aux 0
 no exec                     ! Disable AUX exec — rarely needed
 transport input none        ! No connections via AUX port
exit
```

---

## 4. MOTD Banner

Legal deterrent banner — required in most enterprise environments:

```
banner motd #
============================================================
 AUTHORIZED ACCESS ONLY — [DEVICE-NAME]
 Enterprise Network Infrastructure & Security Lab
 Unauthorized access is strictly prohibited.
 All sessions are monitored and logged.
============================================================
#
```

---

## 5. DNS Lookup Disable

Prevents the router from trying to resolve mistyped commands as hostnames (causes long delays):

```
no ip domain-lookup
```

---

## 6. Logging Configuration

```
logging buffered 16384            ! Store logs in RAM (router)
logging buffered 8192             ! Smaller buffer for switches
logging console critical          ! Only critical to console (reduces noise)
logging trap informational        ! Send informational+ to syslog server
service timestamps log datetime msec localtime
service timestamps debug datetime msec
```

---

## 7. Unused Services Disabled

```
no service tcp-small-servers      ! Disable echo, discard, chargen
no service udp-small-servers      ! Same for UDP
no ip finger                      ! Disable finger service
no ip http server                 ! Disable HTTP management (use SSH)
no ip http secure-server          ! Disable HTTPS management if not needed
no cdp run                        ! (Optional) Disable CDP on untrusted interfaces
```

---

## 8. Switch-Specific Hardening

### Port Security

Applied to access ports to prevent MAC flooding and rogue devices:

```
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation restrict
 switchport port-security aging time 10
exit
```

**Violation Modes:**

| Mode       | Action on Violation                                      |
|------------|----------------------------------------------------------|
| `protect`  | Drop packets from unknown MAC; no alert                  |
| `restrict` | Drop packets; increment violation counter; syslog        |
| `shutdown` | Err-disable the port immediately; requires manual recovery|

**Recommendation:** Use `shutdown` on Finance/Server ports, `restrict` on IT/HR ports.

### Disable and Park Unused Ports

```
interface range FastEthernet0/9 - 22
 switchport mode access
 switchport access vlan 99        ! VLAN 99 = unused parking VLAN
 shutdown                         ! Administratively shut down
exit
```

### STP PortFast and BPDUGuard

```
! Global defaults
spanning-tree portfast default
spanning-tree portfast bpduguard default

! Or per-interface
interface FastEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable
exit
```

**PortFast:** Skips STP listening/learning states — immediate connectivity for end hosts.  
**BPDUGuard:** If a BPDU is received on a PortFast port (rogue switch), the port is err-disabled immediately.

---

## 9. Native VLAN Security

```
! Do NOT use VLAN 1 as native VLAN
! Use Management VLAN 50 as native on all trunks

interface GigabitEthernet0/1
 switchport trunk native vlan 50
exit

! Optionally, tag the native VLAN to prevent VLAN hopping
vlan dot1q tag native         ! (IOS XE — not in all PT versions)
```

---

## 10. Save Configuration

Always save after each change:

```
end
write memory

! Or equivalently:
copy running-config startup-config
```

---

## Hardening Checklist

| Control                          | Applied | Device(s)       |
|----------------------------------|---------|-----------------|
| `enable secret` set              | ✅      | All             |
| SSH v2 only on VTY               | ✅      | All             |
| Telnet disabled                  | ✅      | All             |
| Console timeout set (5 min)      | ✅      | All             |
| `service password-encryption`    | ✅      | All             |
| MOTD banner configured           | ✅      | All             |
| `no ip domain-lookup`            | ✅      | All             |
| Unused ports shutdown + VLAN 99  | ✅      | All switches    |
| Port security on access ports    | ✅      | HQ-ACCESS-SW1/2 |
| BPDUGuard on access ports        | ✅      | All switches    |
| Native VLAN ≠ VLAN 1             | ✅      | All trunks      |
| SSH access-class applied         | ✅      | All             |
| Logging configured               | ✅      | All             |
| AUX port disabled                | ✅      | All routers     |
| RSA key ≥ 2048 bits              | ✅      | All             |
