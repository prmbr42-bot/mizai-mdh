# MizAI Master Data Hub

Power Apps Code App — React + TypeScript + Vite

## Phase Status
- [x] Phase 1 — Navigation shell, routing, breadcrumb, layout
- [x] Phase 2 — Step 1: Basic Info form
- [x] Phase 3 — Step 2: Reference Item Search (D365 OData wired, needs D365_BASE_URL)
- [x] Phase 4 — Step 3: Review & Submit (Tier model, collapsible sections, progress panel)
- [ ] Phase 5 — Submit → Power Automate trigger, My Requests / Approvals live data

## Setup

```bash
npm install
cp .env.example .env.local
# Set VITE_D365_BASE_URL in .env.local
npm run dev
```

## Environment Variables
| Variable | Purpose |
|---|---|
| `VITE_D365_BASE_URL` | D365 F&SC base URL for OData calls |
| `VITE_PA_SUBMIT_URL` | Power Automate HTTP trigger (Phase 5) |

## Key D365 OData Entities
| Entity | OData Collection |
|---|---|
| Released Products | `ReleasedProductsV2` |
| Item Groups | `ItemGroups` |
| Vendors | `VendorsV2` |
| Units of Measure | `UnitOfMeasures` |
| Item Classes (custom) | `MA_ItemClassTable` |
| Brand Codes (custom) | `mizkanMA_BrandCodes` |

## Draft Persistence
Wizard state stored in `sessionStorage` under key `mizai_mdh_draft`.
Survives page refresh. Cleared on `resetDraft()` or tab close.

## Dataverse Table (Phase 5)
`mizkanMA_NewItemRequest` — tracks submitted requests for My Requests + Approvals screens.
