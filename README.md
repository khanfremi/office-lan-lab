# Office building network with redundant uplinks and port security

A company uses four floors, with one department on each. Every floor needs its own network, must stay online when an uplink fails, and must block unknown devices.

![Network diagram of the four-floor building](diagrams/WUP-L02-topology.png)

The same lab in Packet Tracer: [floor view](screenshots/WUP-L02-01-floor-view.png)

Built in Cisco Packet Tracer with two Catalyst 3560 core switches, four Catalyst 2960 floor switches and four PCs.

## Network plan

| Floor | Department | VLAN | Subnet | Gateway | Floor switch |
| --- | --- | --- | --- | --- | --- |
| 4 | Finance | 40 | 10.10.40.0/24 | 10.10.40.1 | HQ-SW06 |
| 3 | IT | 30 | 10.10.30.0/24 | 10.10.30.1 | HQ-SW05 |
| 2 | HR | 20 | 10.10.20.0/24 | 10.10.20.1 | HQ-SW04 |
| 1 | Sales | 10 | 10.10.10.0/24 | 10.10.10.1 | HQ-SW03 |
| Ground | Server room, switch management | 99 | 10.10.99.0/24 | 10.10.99.1 | HQ-SW01, HQ-SW02 |

PCs get addresses from .100 to .199 by DHCP.

## How it works

1. Each floor switch has two uplinks, one to each core switch.
2. Rapid PVST+ keeps one uplink active and blocks the other to prevent a loop.
3. HQ-SW01 is the spanning tree root, the gateway for every VLAN and the DHCP server. HQ-SW02 is the backup root.
4. Each PC port accepts one MAC address. Any other device shuts the port down.

## Results

| Test | Result |
| --- | --- |
| All four PCs get an address by DHCP | Pass |
| Sales PC to HR, IT and Finance | Pass, only the first ping to each timed out |
| HQ-SW01 is the spanning tree root for all five VLANs | Pass |
| Main uplink of floor 1 cut during a ping | Pass, no ping lost |
| Unknown MAC address on the Sales port | Pass, the port shut down |

Details: [lab notes](labs/WUP-L02-Building-Design/README.md)

## Build it yourself

1. Open [WUP-L02-Building-Design.pkt](labs/WUP-L02-Building-Design/WUP-L02-Building-Design.pkt) in Cisco Packet Tracer 9.2.0.
2. To rebuild a switch instead, paste [vlans.cfg](labs/WUP-L02-Building-Design/configs/vlans.cfg) in configuration mode, then the switch's file from [configs](labs/WUP-L02-Building-Design/configs). I have not tested this restore yet.

The devices, cables and floor view can also be created by script: [build-topology.js](labs/WUP-L02-Building-Design/build-topology.js).

## Version 1

This project started as a [three-department office LAN](labs/WUP-L01-Office-LAN/README.md) in EVE-NG, with one router and one switch. Each was a single point of failure. Version 2 adds a second core switch and a spare uplink for every floor.

## More

- [Design decisions](docs/decisions.md)
- [Troubleshooting log](docs/troubleshooting.md)
- [OSPF triangle lab](labs/WUP-L04-OSPF-Triangle/README.md): three routers in CML with multi-area OSPF and a link failover test
- [Article on Medium](https://medium.com/@khanfremi/i-cut-the-main-uplink-of-an-office-floor-no-pings-were-lost-11737fcdc027): the design, the tests and what is still missing

## What I would add for a real building

- Gateway redundancy with HSRP. If HQ-SW01 fails, the floors can't reach each other.
- Access lists between departments. At the moment every VLAN can reach every other one.
- SSH with named users for switch management.
- Unused ports on the core switches turned off, as they already are on the floors.
