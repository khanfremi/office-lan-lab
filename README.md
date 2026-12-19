# Office LAN with VLANs, inter-VLAN routing and DHCP

A small office has three departments that need separate networks but must still reach each other. This lab puts each department in its own VLAN, with one router as the gateway and DHCP server for all three.

![Topology](screenshots/WUP-L01-01-topology.png)

Built in EVE-NG with one Cisco IOS router, one Cisco IOS switch and three virtual PCs.

## Network plan

| Department | VLAN | Subnet | Gateway | DHCP range | Switch port |
| --- | --- | --- | --- | --- | --- |
| Sales | 10 | 10.10.10.0/24 | 10.10.10.1 | .100 to .199 | Ethernet0/1 |
| HR | 20 | 10.10.20.0/24 | 10.10.20.1 | .100 to .199 | Ethernet0/2 |
| IT | 30 | 10.10.30.0/24 | 10.10.30.1 | .100 to .199 | Ethernet0/3 |

Switch management address: 10.10.30.2, in the IT VLAN.

## How it works

1. Each PC connects to an access port in its department's VLAN.
2. One 802.1Q trunk carries all three VLANs from the switch to the router.
3. The router has one subinterface per VLAN, which is that department's gateway.
4. The router gives out addresses from one DHCP pool per VLAN.

## Results

| Test | Result |
| --- | --- |
| All three PCs get an address by DHCP | Pass |
| Sales PC to HR PC | 5 of 5 replies |
| Sales PC to IT PC | 5 of 5 replies |
| Switch erased, then restored from its saved config by script | Pass, 1 min 8 s |

![Pings from the Sales PC to HR and IT](screenshots/WUP-L01-02-ping-between-vlans.png)

All tests: [lab notes](labs/WUP-L01-Office-LAN/README.md)

## Build it yourself

You need EVE-NG and your own licensed Cisco IOL router and switch images. No images are included here.

1. Import [WUP-L01-Office-LAN.zip](labs/WUP-L01-Office-LAN/WUP-L01-Office-LAN.zip) into EVE-NG, and select your own images if the names differ.
2. Start the router and the switch.
3. If they start without a config, paste [HQ-SW01.cfg](labs/WUP-L01-Office-LAN/configs/HQ-SW01.cfg) and [HQ-RTR01.cfg](labs/WUP-L01-Office-LAN/configs/HQ-RTR01.cfg) in configuration mode.
4. Run `no shutdown` on the router's Ethernet0/0 and the switch's Vlan30, then `write memory` on both.
5. Start the PCs, run `ip dhcp` on each, then ping between them.

## More

- [Design decisions](docs/decisions.md)
- [Troubleshooting log](docs/troubleshooting.md)

## What I would add for a real office

- Access lists between departments. At the moment every VLAN can reach every other one.
- SSH with named users for device management, and the switch's web server turned off.
- A second switch and router, because each one is a single point of failure here.
