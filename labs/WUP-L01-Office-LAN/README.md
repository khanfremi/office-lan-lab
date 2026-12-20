# WUP-L01-Office-LAN

- **Project:** 01-warmup-office-lan
- **Runs on:** EVE-NG
- **Goal:** Three VLANs with routing and DHCP
- **Started:** 19 December 2026
- **Finished:** 19 December 2026

## Devices and addresses

| Device | Interface | VLAN | Address | Gateway | Connects to |
| --- | --- | --- | --- | --- | --- |
| HQ-RTR01 | Ethernet0/0 | trunk | no address | none | HQ-SW01 Ethernet0/0 |
| HQ-RTR01 | Ethernet0/0.10 | 10 SALES | 10.10.10.1/24 | none | |
| HQ-RTR01 | Ethernet0/0.20 | 20 HR | 10.10.20.1/24 | none | |
| HQ-RTR01 | Ethernet0/0.30 | 30 IT | 10.10.30.1/24 | none | |
| HQ-SW01 | Vlan30 (management) | 30 IT | 10.10.30.2/24 | 10.10.30.1 | |
| HQ-SALES-PC01 | eth0 | 10 SALES | DHCP, 10.10.10.100 to .199 | 10.10.10.1 | HQ-SW01 Ethernet0/1 |
| HQ-HR-PC01 | eth0 | 20 HR | DHCP, 10.10.20.100 to .199 | 10.10.20.1 | HQ-SW01 Ethernet0/2 |
| HQ-IT-PC01 | eth0 | 30 IT | DHCP, 10.10.30.100 to .199 | 10.10.30.1 | HQ-SW01 Ethernet0/3 |

## Steps

1. HQ-SW01: VLANs 10, 20 and 30, three access ports, one trunk, management address
2. HQ-RTR01: one subinterface and one DHCP pool per VLAN
3. PCs: address by DHCP

## Tests and results

Tested on 19 December 2026.

| Test | Result |
| --- | --- |
| HQ-SALES-PC01 gets an address | 10.10.10.100 |
| HQ-HR-PC01 gets an address | 10.10.20.100 |
| HQ-IT-PC01 gets an address | 10.10.30.100 |
| HQ-RTR01 to HQ-SW01, 10.10.30.2 | 5 of 5 replies |
| Sales gateway to HR PC | 5 of 5 replies |
| Sales gateway to IT PC | 5 of 5 replies |
| HR gateway to Sales PC | 5 of 5 replies |
| HQ-SW01 erased and restored from `configs/HQ-SW01.cfg` | Pass, 1 min 8 s; gateway pings to all PCs 5 of 5 afterwards |
| Sales PC to HR PC, 10.10.20.100 | 5 of 5 replies |
| Sales PC to IT PC, 10.10.30.100 | 5 of 5 replies |

Screenshots: [topology](../../screenshots/WUP-L01-01-topology.png), [pings between VLANs](../../screenshots/WUP-L01-02-ping-between-vlans.png). The replies show `ttl=63`: one less than 64, so they passed through one router.

## Backup

- [ ] Configs or code saved before the change
- [x] Configs or code saved after the change
- [x] Lab exported: [WUP-L01-Office-LAN.zip](WUP-L01-Office-LAN.zip), with the router and switch configs inside
- [x] One restore tested (HQ-SW01, 19 December 2026)

To restore a device: paste its file from `configs/` in configuration mode, run `no shutdown` on the interfaces in use, then `write memory` and repeat the tests.

## Build it yourself

You need EVE-NG and your own licensed Cisco IOL router and switch images. No images are included here.

1. Import [WUP-L01-Office-LAN.zip](WUP-L01-Office-LAN.zip) into EVE-NG, and select your own images if the names differ.
2. Start the router and the switch.
3. If they start without a config, paste [HQ-SW01.cfg](configs/HQ-SW01.cfg) and [HQ-RTR01.cfg](configs/HQ-RTR01.cfg) in configuration mode.
4. Run `no shutdown` on the router's Ethernet0/0 and the switch's Vlan30, then `write memory` on both.
5. Start the PCs, run `ip dhcp` on each, then ping between them.
