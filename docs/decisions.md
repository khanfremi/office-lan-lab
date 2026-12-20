# Design decisions

Version 1 is the office LAN in EVE-NG. Version 2 is the four-floor building in Packet Tracer.

# Version 1: office LAN

## Decision: How to route between VLANs

- **Options considered:** Router with subinterfaces, or a Layer 3 switch
- **Chosen:** Router with subinterfaces
- **Reason:** It needs one cable and one router, which suits a small office. All traffic between VLANs shares that one link, so a larger office would be better with a Layer 3 switch.

## Decision: Where DHCP runs

- **Options considered:** On the router, or on a separate server
- **Chosen:** On the router
- **Reason:** The router is already in every VLAN, so it needs no extra server and no DHCP relay.

## Decision: Address plan

- **Options considered:** One subnet for everyone, or one /24 per department
- **Chosen:** One /24 per department, with the VLAN number in the address (VLAN 10 is 10.10.10.0/24)
- **Reason:** The address shows the department at a glance. DHCP uses only .100 to .199, so .1 to .99 stay free for gateways, switches and printers.

## Decision: VTP mode on the switch

- **Options considered:** VTP server (the default), or transparent
- **Chosen:** Transparent
- **Reason:** The VLANs are stored in the switch's config file, so one backup file restores everything. Another switch also cannot change the VLAN list by accident.

## Decision: VLANs allowed on the trunk

- **Options considered:** All VLANs (the default), or only those in use
- **Chosen:** Only 10, 20 and 30
- **Reason:** Unused VLANs do not cross the link.

# Version 2: four-floor building

## Decision: How to route between VLANs

- **Options considered:** Router with subinterfaces, as in version 1, or a Layer 3 switch
- **Chosen:** Layer 3 switch (HQ-SW01)
- **Reason:** Traffic between floors no longer shares one link to a router.

## Decision: How to connect the floors

- **Options considered:** One uplink per floor, or one uplink to each of two core switches
- **Chosen:** Two uplinks per floor
- **Reason:** A floor stays connected when one uplink fails. Spanning tree blocks the spare link, so there is no loop.

## Decision: Where the spanning tree root is

- **Options considered:** Let the switches elect one, or set it
- **Chosen:** HQ-SW01 is the root and HQ-SW02 is the backup root
- **Reason:** HQ-SW01 is also the gateway, so traffic takes the direct uplink to it.

## Decision: How to protect the user ports

- **Options considered:** Open ports, or port security
- **Chosen:** One learned MAC address per port, shut down on a violation, plus BPDU guard. Unused ports on the floor switches are off.
- **Reason:** An unknown PC or an extra switch can't join the network unnoticed.
