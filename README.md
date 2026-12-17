# Enterprise Wireless Infrastructure Design | Wi-Fi 6E

**Ahmed Elsayed · triOS College · Advanced Network Technologies · September 2, 2026**

[Ahmed Elsayed — Personal Website & Technical Portfolio](https://ahmedelsayed-ai.github.io/AhmedElsayed-Ai/)

An academic infrastructure change proposal for a campus migrating from predominantly wired desktop and VoIP connectivity to a secure, scalable wireless network. The project combines requirements analysis, logical network design, identity-based access control, RF planning, vendor evaluation, cost estimation and a proposed troubleshooting and acceptance plan.

**Project type: conceptual design.** No physical campus deployment, RF measurements or production acceptance results are claimed.

## Design at a glance

| 500 planned PCs | 75 planned voice handsets | 13 active APs + 1 spare | CAD 8,362 estimated budget |
| :---: | :---: | :---: | :---: |
| 5 network VLANs | 3 vendors evaluated | 10-page original report | 14-slide original presentation |

**Technologies:** Wi-Fi 6E · 802.1X · WPA3-Enterprise · RADIUS/NPS · Active Directory · VLANs · ACLs · QoS/WMM · PoE+ · 802.11r/k/v · UniFi Network

## Phase 1 — Requirements and constraints

The proposed network must support approximately 500 wireless desktop PCs, 75 VoWi-Fi phones, additional staff/student BYOD devices and guest internet access. High-density laptop classrooms, concrete walls and risers, roaming paths, common areas and perimeter signal control inform the design. The proposal reuses existing Ethernet backhaul where feasible, subject to cable and port verification.

The design balances capacity, security and procurement cost rather than merely adding APs. The original floor plan identifies potential attenuation and coverage challenges, but does not establish exact RF behavior. The 13 proposed active APs require survey-based validation.

[Full requirements traceability](docs/design-requirements.md)

## Phase 2 — Logical architecture

```mermaid
flowchart TD
    I["Internet"] --- F["Firewall / router"]
    F --- C["Core / distribution switch"]
    C --- S["Pro Max 24 PoE switch"]
    S --- A["13 proposed U6 Enterprise APs"]
    C --- R["RADIUS / NPS"]
    R --- AD["Active Directory"]
    S --- M["CloudKey+ / UniFi management"]
    A --- ST["Staff / VLAN 10"]
    A --- SU["Students / VLAN 20"]
    A --- V["Voice / VLAN 30"]
    A --- G["Guests / VLAN 40"]
    M -. "Admin-only management VLAN 50" .- C
    A -. "802.1X authentication" .-> R
```

The generic topology is reconstructed from the original presentation; it is not a physical map. The proposed Ubiquiti UniFi architecture includes centralized management, PoE switching, VLAN trunking, DHCP scopes, DNS, firewall policies and enterprise authentication. One additional AP is retained as a cold spare.

## Phase 3 — Vendor evaluation

| Vendor / model | Design rationale | Planning unit cost (CAD) | 13 APs (CAD) |
| --- | --- | ---: | ---: |
| Cisco Meraki MR57 | Cloud-managed enterprise capabilities; higher acquisition and licensing cost | 3,105 | 40,365 |
| HPE Aruba AP-635 | Enterprise security and RF feature set | 1,200 | 15,600 |
| Ubiquiti U6 Enterprise | Proposed balance of Wi-Fi 6E capability and acquisition cost; locally managed option | 379 | 4,927 |

The proposal recommends U6 Enterprise based on the original September 2026 assumptions, not a new market comparison. AP hardware-only estimated expenditure is approximately 87.8% lower than the Cisco option. This is not realized savings, an equivalent feature comparison or a complete total cost of ownership analysis.

[Vendor comparison data](evidence/vendor-comparison-cad.csv)

## Phase 4 — Identity, security and network segmentation

| Role | VLAN | Proposed authentication | Access policy |
| --- | ---: | --- | --- |
| Staff | 10 | WPA3-Enterprise / 802.1X | Permitted internal resources and internet |
| Students | 20 | WPA3-Enterprise / 802.1X | Student resources and internet |
| VoWi-Fi | 30 | Enterprise authentication / device policy | Voice services, WMM/QoS |
| Guests | 40 | Encrypted guest WLAN and captive portal | Internet only, client isolation |
| Management | 50 | Admin-only access | AP, switch and controller administration |

```mermaid
flowchart TD
    U["Registered staff/student device"] --> SS["Enterprise SSID"]
    SS --> R["802.1X / RADIUS NPS"]
    R --> AD["AD identity / group policy"]
    AD --> P["Authorized VLAN and firewall policy"]
    G["Guest device"] --> GS["Guest SSID"]
    GS --> GP["Portal and isolation policy"]
    GP --> FW["Firewall / ACLs"]
    FW --> NET["Internet only"]
```

The proposal favors certificate-based authentication for managed devices where PKI and device-management processes support it. Guest access must remain isolated from internal services, with any infrastructure exceptions explicitly defined and tested. A captive portal is not itself proof of encryption or isolation. Band/security compatibility and regulatory requirements must be validated before deployment.

[Proposed VLAN policy matrix](design/vlan-policy.csv)

## Phase 5 — RF design, roaming and capacity

| Band | Proposed use | Planning approach |
| --- | --- | --- |
| 2.4 GHz | Compatibility | 20 MHz, channels 1/6/11, lower power |
| 5 GHz | Main production band | 40 MHz in dense areas; 80 MHz only where spectrum permits |
| 6 GHz | Compatible Wi-Fi 6E clients | Selectively wider channels while preserving reuse |

The design uses interior AP placement, controlled cell overlap, 802.11r/k/v where compatible, WMM/QoS for voice and survey-driven power/channel adjustments. The original AP markers are conceptual positions, not coverage heat maps. Public documentation excludes the building's original floor plan and precise AP locations.

**Planning calculations:** 575 specified PC/phone endpoints before additional BYOD and guest demand; approximately 44 per active AP if evenly distributed. This average is not a capacity guarantee. Using the original assumed maximum 22 W per AP, 13 APs require 286 W against the proposed 400 W PoE budget, leaving 114 W nominal headroom. Port-level PoE, multigig availability, switching/uplink capacity and redundancy remain to be verified. A spare AP does not eliminate switch failure as a shared risk.

[Capacity and resilience review](docs/capacity-and-resilience.md)

## Phase 6 — Budget

| Item | Estimated CAD |
| --- | ---: |
| 13 U6 Enterprise APs | 4,927 |
| 1 cold-spare AP | 379 |
| Pro Max 24 PoE switch | 1,089 |
| CloudKey+ | 355 |
| Cabling and mounting allowance | 650 |
| Self-hosted UniFi Network software license | 0 |
| **Subtotal** | **7,400** |
| HST (13%) | 962 |
| **Total** | **8,362** |

Historical academic planning estimates, not current vendor quotes. Shipping, installation labour, support and other lifecycle costs require separate confirmation.

[Budget data](evidence/budget-estimate-cad.csv)

## Reproducible budget validation

```sh
node scripts/validate-budget.mjs
```

The [JavaScript budget checker](scripts/validate-budget.mjs) is a new portfolio utility, not part of the original assignment. Its calculation was exercised on both published CSV files: CAD 7,400 subtotal, CAD 962 HST, CAD 8,362 total and all three AP estimates reconciled. A deliberately altered line total was rejected. The command-line wrapper and deployment itself were not run as part of this check. It does not retrieve market prices or verify wireless capacity.

## Phase 7 — Troubleshooting and acceptance planning

| Potential issue | Diagnostic focus | Proposed acceptance evidence |
| --- | --- | --- |
| Authentication failure | 802.1X, RADIUS, AD, certificates and client logs | Successful authorized authentication |
| Connected without access | VLAN, DHCP, DNS, routing and ACLs | Correct address and intended access |
| Weak signal or dead zone | RSSI, SNR, obstacles and power | RF survey results |
| Slow connectivity | Channel utilization, retries, backhaul and client demand | Representative throughput |
| Voice interruption | Roaming, WMM/QoS, jitter and packet loss | Walking-call validation |
| Guest access leakage | VLAN and firewall policy, client isolation | Internal access blocked; internet available |
| AP failure | PoE, switch port, controller and coverage | Controlled failover and spare adoption |
| Perimeter leakage | Survey, transmit power and placement | Agreed boundary criteria |

Proposed acceptance includes a busy-period capacity test, an active RF survey, identity and role-based access validation, voice walking tests and controlled single-AP outage testing. Thresholds must be agreed with stakeholders. No tests have been executed as part of this conceptual assignment.

[Detailed troubleshooting and acceptance runbook](docs/troubleshooting-and-acceptance.md)

## Evidence and documentation

- [Source inventory and publication limitations](docs/source-inventory.md)
- [Requirements traceability](docs/design-requirements.md)
- [Troubleshooting and acceptance plan](docs/troubleshooting-and-acceptance.md)
- [Capacity and resilience review](docs/capacity-and-resilience.md)
- [Budget estimate](evidence/budget-estimate-cad.csv)
- [Vendor comparison](evidence/vendor-comparison-cad.csv)
- [VLAN policy](design/vlan-policy.csv)

## Skills demonstrated

Enterprise WLAN planning, requirements analysis, network topology design, vendor evaluation, security architecture, identity integration, VLAN segmentation, wireless capacity and RF planning, voice QoS, budget estimation, troubleshooting methodology and technical presentation.

## Scope and evidence limitations

The original 10-page Word report and 14-slide presentation were reviewed. The public portfolio is a privacy-conscious adaptation rather than a copy of the original campus drawings. The diagrams represent the proposed logical network, not verified infrastructure. Vendor information and prices are historical assumptions from the original submission and were not revalidated. No installation, measured throughput, coverage guarantee or completed incident resolution is claimed.

## Languages, tools and evidence status

**Languages and file formats:** JavaScript (budget validation utility), CSV, Mermaid, Markdown.

Academic design derived from a 10-page report and 14-slide presentation; five-VLAN policy and historic estimates are published. The offline budget function reconciled the three vendor totals and CAD 8,362 estimate and rejected a changed line. The utility is a review addition; no network deployment or RF measurements are claimed.
