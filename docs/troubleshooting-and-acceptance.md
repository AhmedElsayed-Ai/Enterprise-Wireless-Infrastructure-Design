# WLAN troubleshooting and acceptance plan

This is a portfolio extension of the September 2026 academic design proposal. These are proposed diagnostic scenarios, not historical incidents or executed acceptance tests. All active tests must be performed with authorization in a suitable maintenance window.

| Symptom | Diagnostic sequence | Proposed verification |
| --- | --- | --- |
| Client cannot join WLAN | Check SSID availability, band/security compatibility, client logs and AP association events; distinguish association from authentication | Supported client associates and proceeds to authentication |
| Enterprise authentication fails | Review NPS/RADIUS events, AD identity/group policy, certificate chain, time and AP-to-RADIUS reachability; never expose shared secrets or bypass certificate validation | Authorized identity receives intended access; rejected identity denied |
| Connected, no network access | Check assigned VLAN, trunk membership, DHCP scope/relay, lease, gateway, DNS and firewall rules | Correct IP and DNS; intended destination reachable |
| Weak signal or dead zone | Measure RSSI/SNR with representative clients; review obstacles, channel and transmit power; adjust placement based on survey | Agreed coverage and SNR criteria met in each target area |
| Slow or congested Wi-Fi | Compare RF utilization, retry rate, client counts, wired link speed, upstream throughput and client capabilities; test local and upstream paths separately | Sustained representative throughput and acceptable utilization |
| VoWi-Fi call drops or poor quality | Compare client roaming events, voice VLAN, WMM/QoS, packet loss, jitter and latency; validate 802.11r/k/v compatibility | Walking calls meet agreed voice quality and interruption criteria |
| Guest reaches internal resource | Trace assigned VLAN and firewall policy; check client isolation, IPv4/IPv6 paths and permitted DNS/DHCP exceptions | Internet works; internal and peer access blocked as intended |
| AP offline | Check switch port, cable, PoE draw/budget, link status, DHCP, controller reachability and events | AP returns to service or spare adopted; neighboring coverage tested |
| Unnecessary perimeter leakage | Survey inside and outside authorized boundary with approved tools; adjust power or placement without compromising internal coverage | Measured signal and access policy meet agreed limits |

## Acceptance sequence

1. Confirm inventory, port speeds, cabling and PoE budget.
2. Validate VLANs, DHCP, DNS, RADIUS and security policies in a controlled environment.
3. Perform an authorized RF survey and tune channels, width, power and placement.
4. Test authentication and role-based access for staff, students, voice, guests and administrators.
5. Test roaming, representative concurrent-client demand and a controlled AP failure.
6. Record test conditions, actual results, remaining defects and sign-off criteria.

Numerical thresholds for coverage, voice quality and capacity must be agreed with stakeholders and validated using the actual client mix. The source proposal does not contain measured values or successful test results. The single-switch design remains a shared failure domain; a spare AP does not provide switch redundancy.
