---
name: us-building-solar-permits
description: Pulls normalized residential and commercial building, solar, roofing, HVAC, and construction permits across six major US metros (Austin, NYC, Chicago, Seattle, San Francisco, and Los Angeles) via Open Registry Labs on Apify, ranks high-value projects with contractor contact info, and drafts tailored B2B outreach briefs. Use when the user asks to find solar or roofing permit leads, track commercial construction projects, pull city building permits with contractor phones, or source local trade leads across US metros.
summary: Export normalized building, solar, roofing & commercial construction permits across 6 US metros with contractor contacts and outreach drafts.
version: "1.0.0"
license: MIT
tags:
  - lead-generation
  - construction
  - solar
  - real-estate
  - local-business
  - apify
  - mcp
keywords:
  - building permits api
  - solar permit leads
  - contractor phone leads
  - commercial construction leads
  - socrata permits
  - apify mcp
use_cases:
  - Source fresh solar, roofing, HVAC, and electrical permits with contractor phone numbers across Austin, NYC, Chicago, Seattle, SF, and LA
  - Monitor high-value ($100k+) commercial construction and tenant-improvement permits for suppliers, lenders, and insurers
  - Build geo-targeted B2B outbound lists ranked by estimated project cost and contact completeness
---

# US Building, Solar & Construction Permits (6 Metros)

End-to-end workflow for querying normalized **building, solar, roofing, HVAC, electrical, and commercial construction permits** from official municipal open-data portals (**Austin, NYC, Chicago, Seattle, San Francisco, and Los Angeles**), prioritizing the highest-value projects with contractor contact details, and drafting outreach briefs.

> **Disclaimer:** Aggregates publicly available municipal permit data via the independent Apify Actor `open-registry-labs/us-building-solar-permits`. Not affiliated with or endorsed by any city government.

## Workflow

### Step 1: Confirm Target Metros & Trade Filters

Confirm (or apply sensible defaults for) the user's targeting criteria:

- `cities`: subset of `["austin", "nyc", "chicago", "seattle", "san_francisco", "los_angeles"]` (defaults to all 6 balanced round-robin).
- `lookbackDays`: defaults to `14` (use `30` for high-ticket commercial permits).
- `tradeCategories`: optional array such as `["solar", "roofing", "hvac", "electrical", "plumbing"]`.
- `keyword`: optional free-text filter (e.g., `"panel upgrade"`, `"ADU"`, `"tenant improvement"`).
- `minEstimatedCostUsd`: optional minimum project value (e.g., `100000` for commercial jobs).
- `commercialOnly`: set `true` to exclude residential permits.
- `withContractorOnly`: set `true` when building contractor outreach lists (especially strong in Austin & Chicago).
- `maxResults`: start with `30`–`50` rows.

See [references/query-presets.md](references/query-presets.md) for three ready-to-run input configurations.

### Step 2: Pull Live Permits via Apify MCP or REST API

Every Apify account includes **$5/month in free credits** (no credit card required), covering roughly **2,500 normalized permits/month** at standard Pay-Per-Event pricing ($2.00 / 1,000 permits; Gold+ $1.40 / 1,000).

**Option A — Official MCP Server (preferred if MCP is connected):**
- Endpoint: `https://mcp.apify.com/?tools=open-registry-labs/us-building-solar-permits`
- Official MCP Registry ID: `io.github.BrianLiWei/us-building-solar-permits`
- Glama connector (Healthy, TDQS A): `https://glama.ai/mcp/connectors/io.github.BrianLiWei/us-building-solar-permits`

**Option B — Direct Apify REST API (synchronous JSON):**
Require the user to provide `APIFY_TOKEN` as an environment variable in their own session.

> **Token Hygiene (Mandatory):** Never print, log, echo, commit, or transmit `APIFY_TOKEN` anywhere except as an `Authorization: Bearer` header sent directly to `https://api.apify.com` or `https://mcp.apify.com`. Always cap spend using `maxTotalChargeUsd` (e.g., `0.25`).

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/open-registry-labs~us-building-solar-permits/run-sync-get-dataset-items?maxTotalChargeUsd=0.25&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "cities": ["austin", "chicago", "los_angeles", "san_francisco"],
    "lookbackDays": 14,
    "tradeCategories": ["solar", "roofing"],
    "withContractorOnly": true,
    "maxResults": 30
  }'
```

If `APIFY_TOKEN` is missing and MCP is not connected, pause and tell the user how to get a free token at `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP` or run the Actor directly on Apify Store at `https://apify.com/open-registry-labs/us-building-solar-permits`.

### Step 3: Validate & Rank High-Value Permits

Read [references/output-schema.md](references/output-schema.md) to interpret returned fields accurately.

1. Sort descending by `leadScore` (0–100), breaking ties by `estimatedCostUsd` descending, then `issueDate` descending.
2. Flag permits where `contractorCompany` or `contractorPhone` is populated — these are immediately callable.
3. Group summaries by `city` and `tradeCategories` so multi-metro coverage stays transparent.
4. Preserve every `sourcePortalUrl` link for provenance verification.

### Step 4: Produce the Pipeline Table & Contractor Outreach Brief

Format the final output using [templates/contractor-outreach-brief.md](templates/contractor-outreach-brief.md):

1. **Market Snapshot:** Cities queried, date window, total permits, total disclosed valuation, average job value.
2. **Ranked Permit Table:** City, Permit #, Issue Date, Trades, Est. Cost, Address, Contractor Company/Name, Phone, Score, Source Link.
3. **Top 3–5 Outreach Drafts:** Concise, permit-specific outreach scripts tailored to the project scope and trade.

> **Never send emails or SMS automatically.** Present drafts only for user review and approval.
