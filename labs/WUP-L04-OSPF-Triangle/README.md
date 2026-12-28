# WUP-L04-OSPF-Triangle

- **Project:** 01-warmup-office-lan
- **Runs on:** Cisco Modeling Labs Free 2.9.1, IOL-XE 17.16 routers and Alpine Linux Desktop PCs
- **Goal:** Three routers in a triangle with multi-area OSPF, and a link failover test
- **Started:** 20 December 2026
- **Finished:** 20 December 2026
- **Prepares:** tracker Network Engineer #6, dynamic routing and gateway redundancy

## Design

Head office has two routers and branch office 1 has one. They are linked in a triangle, so every router has two paths to the others.

![Network diagram with the three OSPF areas](../../diagrams/WUP-L04-topology.png)

The lab running in CML:

![The lab in CML with the three OSPF areas](../../screenshots/WUP-L04-01-topology.png)

| OSPF area | What is in it |
| --- | --- |
| 0, backbone | The three router links and all loopbacks |
| 10, HQ | HQ LAN 10.10.50.0/24 |
| 20, branch | Branch LAN 10.20.50.0/24 |

HQ-RTR01 joins areas 0 and 10, and BR1-RTR01 joins areas 0 and 20, so both are area border routers. All interfaces are passive except the router links, so OSPF hellos are not sent towards the PCs.

## Devices and addresses

| Device | Interface | Address | Connects to |
| --- | --- | --- | --- |
| HQ-RTR01 | Ethernet0/0 | 10.10.50.1/24 | HQ-PC01 |
| HQ-RTR01 | Ethernet0/1 | 10.10.255.1/30 | HQ-RTR02 Ethernet0/0 |
| HQ-RTR01 | Ethernet0/2 | 10.10.255.5/30 | BR1-RTR01 Ethernet0/2 |
| HQ-RTR01 | Loopback0 | 10.10.254.1/32, router ID 1.1.1.1 | |
| HQ-RTR02 | Ethernet0/0 | 10.10.255.2/30 | HQ-RTR01 Ethernet0/1 |
| HQ-RTR02 | Ethernet0/1 | 10.10.255.9/30 | BR1-RTR01 Ethernet0/1 |
| HQ-RTR02 | Loopback0 | 10.10.254.2/32, router ID 2.2.2.2 | |
| BR1-RTR01 | Ethernet0/0 | 10.20.50.1/24 | BR1-PC01 |
| BR1-RTR01 | Ethernet0/1 | 10.10.255.10/30 | HQ-RTR02 Ethernet0/1 |
| BR1-RTR01 | Ethernet0/2 | 10.10.255.6/30 | HQ-RTR01 Ethernet0/2 |
| BR1-RTR01 | Loopback0 | 10.20.254.1/32, router ID 3.3.3.3 | |
| HQ-PC01 | eth0 | 10.10.50.10/24, gateway 10.10.50.1 | HQ-RTR01 |
| BR1-PC01 | eth0 | 10.20.50.10/24, gateway 10.20.50.1 | BR1-RTR01 |

## Steps

1. Lab built in CML with addresses preconfigured, and the OSPF areas drawn as shapes
2. OSPF on HQ-RTR01, HQ-RTR02 and BR1-RTR01
3. Neighbours, routes and a ping between the PCs checked
4. Direct link between HQ-RTR01 and BR1-RTR01 shut during a ping, then turned back on
5. Configs saved on the routers and in `configs/`

## Tests and results

Tested on 20 December 2026.

| Test | Result |
| --- | --- |
| Each router has the other two as `FULL` neighbours | Pass |
| BR1-RTR01 learns the HQ LAN as an inter-area route (`O IA`) | Pass |
| HQ-PC01 to BR1-PC01, 10.20.50.10 | Pass, 5 of 5 replies, again after the PCs were replaced |
| HQ-RTR01 Ethernet0/2 shut during a continuous ping | Pass, 33 sent, 33 received, no loss |
| Route to 10.20.50.0/24 after the link was shut | Moved to HQ-RTR02, via 10.10.255.2, cost 20 to 30 |
| Link turned back on | BR1-RTR01 `FULL` again within 6 seconds |

## Problem: pings failed after the PCs were replaced

- **Date:** 20 December 2026
- **Symptom:** Both PCs were replaced with CML Desktop nodes, to show a PC symbol, with the same addresses. HQ-PC01 then got no reply from BR1-PC01: 5 sent, 0 received.
- **Cause:** The routers still had ARP entries that linked the PC addresses to the MAC addresses of the old PCs. Cisco keeps ARP entries for 4 hours.
- **Fix:** `clear arp-cache` on BR1-RTR01 and HQ-RTR01. The ping then worked, 5 of 5.
- **Lesson:** After replacing a device that keeps its IP address, clear the ARP cache on its gateway.

## Known limit

HQ-PC01 has only one gateway, HQ-RTR01. If that router fails, the HQ LAN is cut off even though HQ-RTR02 has a path. Next step: HSRP between HQ-RTR01 and HQ-RTR02, with a second link to the HQ LAN.

## Backup

- [x] Configs saved on all three routers (`copy running-config startup-config`)
- [x] Configs in [configs](configs), written from the commands typed on the consoles, not exported from the routers
- [ ] Lab exported from CML with the OSPF config
- [ ] One restore tested
