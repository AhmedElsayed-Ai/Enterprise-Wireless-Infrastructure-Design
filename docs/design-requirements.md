# Requirements and design traceability

Source: Ahmed Elsayed, IT3A Advanced Network Technologies Assignment 2, September 2, 2026. This is a proposed design, not a completed deployment.

| Requirement | Proposed response | Acceptance evidence still required |
| --- | --- | --- |
| 500 desktop PCs migrating to WLAN; 75 VoWi-Fi phones | Wi-Fi 6E, PoE backhaul, dedicated voice VLAN, WMM/QoS | Concurrent-client capacity and voice tests |
| High-density laptop rooms | AP placement near high-demand areas; 5/6 GHz capacity | Per-room RF survey and utilization |
| Staff and students | Separate SSIDs/VLANs, enterprise authentication | Authorized login and access tests |
| Guest waiting/common areas | Guest SSID, captive portal, internet-only access | Guest association and isolation tests |
| Strong authentication | WPA3-Enterprise, 802.1X, RADIUS/NPS with AD | Certificate trust, client compatibility, policy tests |
| Interference and dead zones | Channel reuse, interior placement, power tuning | RSSI, SNR, retry and channel utilization measurements |
| Roaming and voice continuity | 802.11r/k/v where compatible; WMM/QoS | Walking call and handoff tests |
| Minimize AP count and maintain continuity | 13 proposed active APs and one cold spare; controlled overlap | Survey and controlled single-AP outage |
| MU-MIMO and beamforming | U6 Enterprise proposed | Verify capabilities and client mix |
| Perimeter control | Interior placement and transmit-power adjustment | Measure signal at perimeter; verify access control |

## Scope assumptions

Existing wired infrastructure may be reused after verifying cable condition, port speeds, PoE capability and uplink capacity. The supplied floor plan informs conceptual placement only. The original proposal lacks a calibrated RF model, confirmed attenuation, exact simultaneous demand and measured throughput. The original architectural drawing and AP locations are not reproduced publicly. No deployment, acceptance test, cost saving or coverage guarantee is claimed.

[Original source inventory](source-inventory.md)
