# Troubleshooting log

## Problem: PC had no address after a restart

- **Date:** 19 December 2026
- **Symptom:** A PC's config looked empty after a restart, although `save` had been run.
- **How I found the cause:** From HQ-RTR01, `show ip dhcp binding` and pings showed all three PCs had their addresses again. The likely cause, not proven, is that the PC asked for an address before the switch was ready.
- **Fix:** The address came back. If it does not, run `ip dhcp`, then `save`. Start the router and switch first, and the PCs about a minute later.
- **Time to resolve:** A few minutes

## Problem: Pings to the other floors failed

- **Date:** 20 December 2026
- **Symptom:** In version 2, the Sales PC had an address but got no reply from the other floors.
- **How I found the cause:** On HQ-SW01, `show ip route` listed all five networks, so routing was fine. `show ip dhcp binding` listed only the Sales PC, so the other PCs had no address yet.
- **Fix:** Set the other three PCs to DHCP. All pings then worked.
- **Time to resolve:** A few minutes
