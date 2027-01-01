---
name: uk-visa-sponsor-leads
description: Queries 140,000+ UK Home Office licensed visa sponsor employers from the dynamically discovered daily GOV.UK CSV via Open Registry Labs on Apify, deduplicated by company with A-rating and immigration route filters (Skilled Worker, Scale-up, Global Business Mobility). Use when the user asks to find UK visa sponsor companies, build UK recruiting or job-seeker target lists, check if an employer holds a Skilled Worker license, or filter A-rated sponsors by city or route.
summary: Query 140,000+ UK Home Office licensed visa sponsors (daily GOV.UK CSV, deduplicated) with A-rating and route filters.
version: "1.0.0"
license: MIT
tags:
  - recruiting
  - lead-generation
  - uk-visas
  - jobs
  - b2b
  - apify
  - mcp
keywords:
  - uk visa sponsor list
  - skilled worker sponsor api
  - home office sponsor register
  - uk recruiting leads
  - scale-up visa sponsors
  - apify mcp
use_cases:
  - Filter A-rated UK Skilled Worker sponsor employers in London, Manchester, Edinburgh, or across the UK
  - Build targeted job-seeker or recruitment-agency outreach lists for UK tech, healthcare, or finance sponsors
  - Verify whether a specific employer currently holds an active UK Home Office sponsorship license
---

# UK Visa Sponsor Register Leads (Home Office Daily CSV)

End-to-end workflow for querying the official **UK Home Office Register of Licensed Sponsors** (140,000+ rows, auto-discovering the latest daily GOV.UK CSV), deduplicating multi-route employers, filtering by city, A-rating, and immigration route, and generating structured target lists or outreach briefs.

> **Disclaimer:** Reads publicly available UK Home Office sponsor register data from `gov.uk` via the independent Apify Actor `open-registry-labs/uk-visa-sponsor-leads`. Not affiliated with or endorsed by the UK Home Office.

## Workflow

### Step 1: Confirm Search Filters

Confirm (or infer sensible defaults for) the user's targeting criteria:

- `query`: optional company name or keyword (e.g., `"software"`, `"AI"`, `"NHS"`, `"robotics"`).
- `cities`: optional UK city filter list (e.g., `["London", "Manchester", "Cambridge"]`).
- `counties`: optional UK county list.
- `routes`: optional visa route filter (e.g., `["Skilled Worker", "Scale-up", "Global Business Mobility"]`).
- `ratings`: optional rating filter (e.g., `["A rating"]`).
- `deduplicateByCompany`: **default `true`** so employers sponsoring multiple routes appear once with all routes merged.
- `maxResults`: start with `50`–`100` rows (cheap at $1.00 / 1,000 employers).

See [references/query-presets.md](references/query-presets.md) for three ready-to-run JSON presets.

### Step 2: Pull Live Sponsor Data via Apify MCP or REST API

Every Apify account includes **$5/month in free credits** (no credit card required), covering roughly **5,000 deduplicated UK sponsor employers/month** at standard Pay-Per-Event pricing ($1.00 / 1,000 rows; Gold+ $0.70 / 1,000).

**Option A — Official MCP Server (preferred if MCP is connected):**
- Endpoint: `https://mcp.apify.com/?tools=open-registry-labs/uk-visa-sponsor-leads`
- Official MCP Registry ID: `io.github.BrianLiWei/uk-visa-sponsor-leads`
- Glama connector (Healthy, TDQS A): `https://glama.ai/mcp/connectors/io.github.BrianLiWei/uk-visa-sponsor-leads`

**Option B — Direct Apify REST API (synchronous JSON):**
Require the user to provide `APIFY_TOKEN` as an environment variable in their own session.

> **Token Hygiene (Mandatory):** Never print, log, echo, commit, or transmit `APIFY_TOKEN` anywhere except as an `Authorization: Bearer` header sent directly to `https://api.apify.com` or `https://mcp.apify.com`. Always cap spend using `maxTotalChargeUsd` (e.g., `0.20`).

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/open-registry-labs~uk-visa-sponsor-leads/run-sync-get-dataset-items?maxTotalChargeUsd=0.20&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "cities": ["London"],
    "routes": ["Skilled Worker"],
    "ratings": ["A rating"],
    "deduplicateByCompany": true,
    "maxResults": 50
  }'
```

If `APIFY_TOKEN` is missing and MCP is not connected, pause and tell the user how to obtain a free token at `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP` or run the Actor directly on Apify Store at `https://apify.com/open-registry-labs/uk-visa-sponsor-leads`.

### Step 3: Validate & Segment Employers

Read [references/output-schema.md](references/output-schema.md) to interpret returned fields accurately.

1. Note the exact `registerDate` (daily GOV.UK snapshot date) and `sourceCsvUrl` for provenance.
2. Prioritize rows with `isARated: true`, `sponsorsSkilledWorker: true`, and higher `routeCount` (signals mature international hiring programs).
3. Group results by `townCity` and `primaryRoute` when presenting territory overviews.

### Step 4: Deliver the Shortlist & Outreach Brief

Format the final output using [templates/sponsor-outreach-brief.md](templates/sponsor-outreach-brief.md):

1. **Register Snapshot:** GOV.UK `registerDate`, filters applied, total unique employers matched, % A-rated.
2. **Ranked Sponsor Table:** Organisation, City, County, Rating, Routes, Route Count, Skilled Worker Flag, Official Register Link.
3. **Top 3–5 Outreach Drafts:** Tailored cover-note or recruiting-agency intro drafts referencing the sponsor's active route coverage.

> **Never send emails or applications automatically.** Present drafts only for user review and approval.
