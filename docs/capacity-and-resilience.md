# Capacity and resilience review

## Design assumptions and arithmetic

- 500 desktop PCs plus 75 VoWi-Fi phones = 575 planned endpoints before additional staff/student BYOD and guests.
- 575 / 13 = approximately 44 planned endpoints per active AP if evenly distributed. This is an arithmetic illustration, not a measured capacity or an RF design target; actual demand and association are uneven.
- Original proposal assumes 22 W maximum draw per AP and 400 W switch PoE budget. 13 × 22 W = 286 W, leaving 114 W nominal headroom before other powered devices and operational reserves.
- The design includes one cold spare, not a 14th continuously operating AP.
- The proposal prefers 2.5 GbE backhaul. Verify the number of multigig-capable switch ports and total uplink capacity; a switch's maximum advertised speed does not establish that all AP-facing ports support that speed.

## Budget review

13 APs at the original quoted planning rates: Ubiquiti CAD 4,927, Aruba CAD 15,600, Cisco CAD 40,365. The Ubiquiti hardware-only estimate is approximately 87.8% below the Cisco estimate. This is a relative AP acquisition estimate, not realized savings or total cost of ownership. Licensing, support, labour, shipping, client upgrades and operational costs must be evaluated separately.

## Outstanding design risks

- Concrete structures and actual radio interference may alter required AP count and placement.
- Wi-Fi 6E/6 GHz use requires compatible clients and appropriate security/regulatory configuration; older clients may need supported alternative bands.
- Verify client roaming compatibility and the enterprise authentication/certificate lifecycle.
- A single access switch, uplink or controller may represent a shared dependency. Confirm service behavior under controller loss and assess redundancy separately.
- Verify DHCP capacity per VLAN, network access policies, WAN bandwidth and voice service dependencies.
- RF leakage cannot be eliminated or guaranteed from a conceptual drawing. Authentication and access controls remain necessary regardless of radio coverage.

These calculations and review points are derived from or added to the original proposal as planning analysis; no performance or availability tests were run.
