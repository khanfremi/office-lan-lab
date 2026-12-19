# Design decisions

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
