# 23_Team_Undefined
Hackathon repository
# SiteFlow: Construction Site Material Tracking & Stoppage Prevention

A mobile-first, static multi-page prototype that helps construction sites record what arrived, track what was used, find the gap between the two, and warn engineers before work stops for lack of material. Built with HTML, CSS, and JavaScript (DOM-based interactions).

> Think of SiteFlow as a **fuel gauge for construction materials**: it shows what is left, how quickly it is being used, and whether the site may run out before the next delivery.

## Live demo

- **Deployed website (Vercel):** [team-undefined-nu.vercel.app/home/index.html](https://team-undefined-nu.vercel.app/home/index.html)
- **Difference Tracker page:** [team-undefined-nu.vercel.app/difference/index.html](https://team-undefined-nu.vercel.app/difference/index.html)

## Documents

- **Product Requirements Document (PDF):** [SiteFlow_PRD_Readable.pdf](docs/SiteFlow_PRD_Readable.pdf)
- **Front-End UI/UX Design Specification:** [SiteFlow_Frontend_Design_Specification.md](docs/SiteFlow_Frontend_Design_Specification.md)

## The problem

Construction sites receive cement, steel (TMT rebar), and bricks from several suppliers. Deliveries and daily usage are usually recorded on paper challans and handwritten registers, which causes three problems:

1. **Delivery records get missed:** paper challans can be delayed, damaged, or lost before they reach the stock records.
2. **Material usage is hard to trace:** material leaves the yard for different work areas without a clear record of who took it or where it was used.
3. **Shortages are found too late:** engineers often discover a stockout only when laborers are already standing idle.

## Our solution

SiteFlow replaces scattered paper records with quick digital entries designed for jobsite conditions (bright sunlight, dust, gloved hands, fast-moving trucks):

- **Instant Gate Inward:** record an arriving truck and its challan photo in under 30 seconds using large touch steppers.
- **1-Tap Issue to Work:** allocate material to a work location and contractor/gang, with a live balance and over-issue protection.
- **Visual Difference Tracking:** compare arrived, issued, and physical-count quantities to reveal the unaccounted gap.
- **Proactive "Runway" Warnings:** show "days left before work stops" and compare it with supplier lead time.

## Core features

| Feature | Who uses it | What it does |
| :--- | :--- | :--- |
| **Live Site Inventory Dashboard** | Site engineer / project manager | Shows stock quantity, unit, stock health, average daily use, supplier lead time, estimated days remaining, and recent site activity. |
| **Gate Inward ("What Arrived")** | Gatekeeper / unloading supervisor | Select material and supplier, capture the challan photo, enter quantity with quick-add controls, add an optional vehicle number, and confirm. A gate pass reference is shown. |
| **Issue to Work ("What Was Used")** | Storekeeper / foreman | Select material, work location, and contractor/gang; set quantity with quick-tap controls. Shows the available balance and blocks any issue greater than available stock. |
| **Difference Tracker ("Where Is the Gap?")** | Civil engineer | Compares total arrived, recorded issued, and physical count for a chosen material and period. Highlights the unaccounted gap, probable leakage locations, a difference log, a physical-count audit, and a WhatsApp summary export. |
| **Stoppage Warning ("What Needs Action?")** | Engineer / buyer | Warns when stock runway is below supplier lead time. Shows current stock, work impact, estimated deficit, and reorder actions (WhatsApp, call supplier, snooze). |

## User flow

1. **Dashboard:** the engineer checks stock cards and alerts.
2. **Gate Inward:** the gatekeeper records a delivery; stock increases.
3. **Issue to Work:** the storekeeper records an issue; stock decreases and over-issue is blocked.
4. **Difference Tracker:** the civil engineer reviews arrivals, issues, and the physical count to find the gap.
5. **Stoppage Warning:** the engineer or buyer reviews the alert and chooses a response.

From the Dashboard, users go to **New Delivery (Inward)** or **Issue to Work**. The dashboard's alert and difference entries lead to the **Difference Tracker** and the **Stoppage Warning**.

## Business rules

- **Stock runway:** estimated days remaining = current available stock ÷ average daily consumption. Example: 60 bags remaining at 30 bags/day is a 2-day runway.
- **Reorder warning:** if the runway is shorter than the supplier lead time, a critical warning is shown.
- **Issue protection:** a user cannot issue more than the available yard balance, and the screen explains why.
- **Health thresholds (design spec):** healthy is more than 5 days of runway, critical is less than 2 days.

## Project structure

- `home/` — dashboard landing page (`index.html`) and its styles.
- `inward/` — Gate Inward page and its styles.
- `issue/` — Issue to Work page and its styles.
- `difference/` — Difference Tracker page and its styles.
- `docs/` — PRD PDF and front-end design specification.

Each page uses shared styling for the design system plus its own page-specific CSS.

## Design system

- **Colors:** Amber `#F59E0B` for primary actions, Emerald `#10B981` for healthy stock, Crimson `#EF4444` for critical warnings, and slate tones for text and surfaces. A dark night-shift theme is part of the design spec.
- **Typography:** Space Grotesk (headings), Plus Jakarta Sans (interface copy), JetBrains Mono (quantities and stock counters).
- **Usability:** mobile-friendly layout, high contrast, readable labels, 12px corner radius, and primary touch targets at least 56px high for gloved hands.

## Scope

**In scope (MVP):** dashboard, gate inward, issue to work, difference tracker, stoppage warning, and mobile-friendly usability.

**Optional (if time permits):** dark/night-shift theme and richer alert history, add/edit supplier and contractor records, inward and issue transactions for the other dashboard materials, more historical filters and reports.

**Out of scope:** full ERP, accounting, invoicing, purchase-order, or payroll features; enterprise multi-site administration and complex permissions; weighbridge, RFID, GPS, or IoT integrations; advanced prediction beyond runway and reorder-threshold logic.

## Tech stack and deployment

- HTML, CSS, and JavaScript with DOM-based interactions
- Deployed on **Vercel**
- No backend service is included in the MVP, so persistent server storage, cross-device sync, authentication, and automatic message delivery are not part of this version.

## Team

| Member | Responsibility |
| :--- | :--- |
| **Swati Kumari** (Team Leader) | Basic research work and PRD preparation |
| **Shivam Tripathi** | Research on features and HTML structures |
| **Raounak** | CSS implementation and logo design |
| **Shivam Mishra** | Market research and analysis |

## Notes

This is a front-end prototype. All quantities, suppliers, dates, lead times, and activity logs are **illustrative sample data**, not verified site records. Some controls are visual examples and may not save data or connect to a live system. The dashboard shows seven material categories (Cement, Steel, Red Clay Bricks, M-Sand, Aggregate 20mm, Binding Wire, Shuttering Plywood 12mm), but the transaction forms currently cover **Cement, Steel, and Bricks**, which form the core MVP.
