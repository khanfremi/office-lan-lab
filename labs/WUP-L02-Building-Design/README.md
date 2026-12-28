# WUP-L02-Building-Design

- **Project:** 01-warmup-office-lan
- **Runs on:** Cisco Packet Tracer 9.2.0
- **Goal:** Four-floor building with one VLAN per floor, redundant uplinks, spanning tree and port security
- **Started:** 20 December 2026
- **Finished:** 20 December 2026

## Design

Two core switches, and one access switch per floor. Every access switch has one uplink to each core switch, so a floor stays connected if one uplink fails. HQ-SW01 routes between the VLANs and gives out addresses.

![Network diagram of the four-floor building](../../diagrams/WUP-L02-topology.png)

| Floor | Department | VLAN | Subnet | Gateway | Access switch | PC |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Sales | 10 SALES | 10.10.10.0/24 | 10.10.10.1 | HQ-SW03 | HQ-SALES-PC01 |
| 2 | HR | 20 HR | 10.10.20.0/24 | 10.10.20.1 | HQ-SW04 | HQ-HR-PC01 |
| 3 | IT | 30 IT | 10.10.30.0/24 | 10.10.30.1 | HQ-SW05 | HQ-IT-PC01 |
| 4 | Finance | 40 FINANCE | 10.10.40.0/24 | 10.10.40.1 | HQ-SW06 | HQ-FINANCE-PC01 |
| all | Switch management | 99 MGMT | 10.10.99.0/24 | 10.10.99.1 | all | none |

PCs get .100 to .199 by DHCP.

## Devices

| Device | Model | Job | Management address |
| --- | --- | --- | --- |
| HQ-SW01 | 3560-24PS | Core, routing, DHCP, spanning tree root | 10.10.99.1/24 |
| HQ-SW02 | 3560-24PS | Second core, backup spanning tree root | 10.10.99.2/24 |
| HQ-SW03 | 2960-24TT | Floor 1 | 10.10.99.3/24 |
| HQ-SW04 | 2960-24TT | Floor 2 | 10.10.99.4/24 |
| HQ-SW05 | 2960-24TT | Floor 3 | 10.10.99.5/24 |
| HQ-SW06 | 2960-24TT | Floor 4 | 10.10.99.6/24 |

## Cables

The core port number matches the number of the access switch.

| From | To | Type |
| --- | --- | --- |
| HQ-SW01 GigabitEthernet0/1 | HQ-SW02 GigabitEthernet0/1 | Trunk |
| HQ-SW01 FastEthernet0/3 to 0/6 | HQ-SW03 to HQ-SW06, GigabitEthernet0/1 | Trunk |
| HQ-SW02 FastEthernet0/3 to 0/6 | HQ-SW03 to HQ-SW06, GigabitEthernet0/2 | Trunk |
| HQ-SW03 to HQ-SW06, FastEthernet0/1 | The PC on that floor | Access |

## Steps

1. Place and name the devices, connect the cables: by hand, or with [build-topology.js](build-topology.js) in a PT Script Module. The script also sets the floor view, with [building-background.png](building-background.png) behind the devices
2. Core switches: VLANs, trunks, spanning tree priorities
3. HQ-SW01: gateways, routing, DHCP
4. Access switches: VLANs, trunks, access port, management address
5. Access ports: PortFast, BPDU guard, port security, unused ports off
6. Tests, configs saved, screenshots

## Tests and results

| Test | Result |
| --- | --- |
| All four PCs get an address by DHCP | Pass: each got .100 in its own subnet |
| Sales PC to the PCs on the other three floors | Pass: 3 of 4 replies from each, only the first ping timed out |
| HQ-SW01 is the spanning tree root for VLANs 10, 20, 30, 40 and 99 | Pass |
| One uplink cut (HQ-SW03 Gi0/1), floor stays connected | Pass: no ping lost, Gi0/2 became the root port |
| Unknown PC (changed MAC address) on HQ-SW03 Fa0/1 is blocked | Pass: port went to Secure-shutdown, violation count 1 |

Screenshot: [floor view](../../screenshots/WUP-L02-01-floor-view.png)

## Known limit

Only HQ-SW01 is a gateway. If it fails, floors can't reach each other. Possible extension: gateway redundancy with HSRP on HQ-SW02.

## Backup

- [x] Configs saved in `configs/`, with the VLAN list in `vlans.cfg`, because exported configs do not contain it
- [x] Lab file saved: [WUP-L02-Building-Design.pkt](WUP-L02-Building-Design.pkt)
- [ ] One restore tested
