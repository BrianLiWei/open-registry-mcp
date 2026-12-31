---
name: sam-gov-federal-rfp-monitor
description: Queries 40,000+ active US federal contract solicitations and Contracting Officer emails and phone numbers from SAM.gov via Open Registry Labs on Apify without a SAM.gov login or 10-req/day API key, scores opportunities with a 100-point Go/No-Go rubric, and drafts CO capability inquiry emails. Use when the user asks to find SAM.gov RFPs, monitor federal contracts, filter by NAICS/PSC/set-aside, qualify GovCon bids, or extract Contracting Officer contact details.
summary: Search active SAM.gov federal RFPs & Contracting Officer contacts with no API key, run Go/No-Go bid scoring, and draft capability inquiries.
version: "1.0.0"
license: MIT
tags:
  - govcon
  - sam-gov
  - rfp
  - federal-contracts
  - lead-generation
  - apify
  - mcp
keywords:
  - sam.gov rfp
  - federal contracts
  - contracting officer email
  - naics
  - govcon bid qualification
  - apify mcp
use_cases:
  - Pull active SAM.gov solicitations with Contracting Officer emails and phones without a 10-req/day API key
  - Track early Sources Sought and Presolicitation notices before formal RFP release
  - Run structured Go/No-Go qualification across NAICS codes and SBA small business set-asides
---

# SAM.gov Federal Contracts & RFP Monitor

End-to-end GovCon workflow for pulling active **SAM.gov** federal contract notices (including Contracting Officer email/phone, NAICS, PSC, Place of Performance, and SBA set-asides) with **no SAM.gov login and no 10-req/day API key**, applying a transparent Go/No-Go bid rubric, and drafting targeted CO capability inquiries.

> **Disclaimer:** Reads publicly available US federal contracting notices from `sam.gov` via the independent Apify Actor `open-registry-labs/us-sam-gov-contracts`. Not affiliated with or endorsed by GSA or the U.S. government.

## Workflow

### Step 1: Capture GovCon Capability Profile

Confirm the user's bidding focus before querying:

- `query`: target keywords (e.g., `"cybersecurity"`, `"cloud migration"`, `"janitorial"`, `"HVAC"`).
- `naicsCodes`: list of 6-digit NAICS codes (e.g., `["541512", "541511"]`).
- `pscCodes`: optional Product/Service Codes (e.g., `["DA01"]`).
- `setAsides`: optional SBA eligibility codes (`"SBA"`, `"8A"`, `"SDVOSBC"`, `"WOSB"`, `"HZC"`).
- `states`: optional Place of Performance 2-letter state codes.
- `noticeTypes`: optional filter (e.g., `["Sources Sought", "Presolicitation"]` for early shaping, or leave open for active RFPs).
- `activeOnly`: keep `true` by default.
- `includeFullDetails`: keep `true` so Contracting Officer emails, direct phone numbers, and Place of Performance are enriched.
- `maxResults`: start with `25`–`50` rows.

Consult [references/naics-set-asides.md](references/naics-set-asides.md) for common NAICS codes, set-aside meanings, and ready-to-run JSON presets.

### Step 2: Pull Live Solicitations via Apify MCP or REST API

Every Apify account includes **$5/month in free credits** (no credit card required), covering roughly **2,000 enriched federal solicitations/month** at standard Pay-Per-Event pricing ($2.50 / 1,000 leads; Gold+ $1.75 / 1,000).

**Option A — Official MCP Server (preferred if MCP is connected):**
- Endpoint: `https://mcp.apify.com/?tools=open-registry-labs/us-sam-gov-contracts`
- Official MCP Registry ID: `io.github.BrianLiWei/us-sam-gov-contracts`
- Pass the JSON input object from Step 1 to the `open-registry-labs/us-sam-gov-contracts` tool.

**Option B — Direct Apify REST API (synchronous JSON response):**
Require the user to provide `APIFY_TOKEN` as an environment variable in their own session.

> **Token Hygiene (Mandatory):** Never print, log, echo, commit, or transmit `APIFY_TOKEN` anywhere except as an `Authorization: Bearer` header sent directly to `https://api.apify.com` or `https://mcp.apify.com`. Always cap spend using `maxTotalChargeUsd` (e.g., `0.25` for a 25–50 row run).

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/open-registry-labs~us-sam-gov-contracts/run-sync-get-dataset-items?maxTotalChargeUsd=0.25&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "cybersecurity",
    "activeOnly": true,
    "naicsCodes": ["541512", "541511"],
    "setAsides": ["SBA", "8A"],
    "includeFullDetails": true,
    "maxResults": 25
  }'
```

If `APIFY_TOKEN` is missing and MCP is not connected, pause and tell the user how to get a free token at `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP` or run the Actor directly on Apify Store at `https://apify.com/open-registry-labs/us-sam-gov-contracts`.

### Step 3: Score Opportunities (100-Point Go / No-Go Rubric)

Read [references/output-schema.md](references/output-schema.md), then score each opportunity transparently:

| Criterion | Points | How to Score |
| --- | --- | --- |
| **NAICS / Scope Fit** | 30 | Exact NAICS + keyword alignment = 30; partial scope overlap = 15; tangential = 0 |
| **Set-Aside Eligibility** | 25 | Matches user's certification (`SBA`/`8A`/`SDVOSBC`/`WOSB`/`HZC`) or Unrestricted = 25; mismatch = 0 (flag No-Go) |
| **Timeline Runway** | 20 | >= 14 days to `responseDeadline` = 20; 7–13 days = 12; < 7 days = 4 (rush risk) |
| **Early-Stage Advantage** | 15 | `Sources Sought` / `Presolicitation` = 15 (shaping window); `Combined Synopsis/Solicitation` or `Solicitation` = 10 |
| **Contact Reachability** | 10 | Both `primaryContactEmail` and `primaryContactPhone` present = 10; email only = 7; missing = 0 |

Assign recommendation:
- **80–100 → GO (Prioritize Immediately)**
- **60–79 → CONDITIONAL (Verify Requirements / Teaming)**
- **Below 60 → NO-GO (Pass or Monitor Only)**

### Step 4: Deliver the Pipeline Table & CO Inquiry Drafts

Format the final briefing using [templates/bid-go-no-go-brief.md](templates/bid-go-no-go-brief.md):

1. **Pipeline Summary:** Query parameters, active notices found, GO / CONDITIONAL / NO-GO breakdown.
2. **Ranked Solicitation Matrix:** Solicitation #, Agency, Notice Type, NAICS, Set-Aside, Deadline, PoP State, CO Contact, Fit Score, SAM.gov Link.
3. **Top 3 Contracting Officer Capability Inquiry Drafts:** Crisp, compliant outreach referencing the exact `solicitationNumber` and `title`, asking relevant clarification/market-research questions (especially effective on `Sources Sought`).

> **Never send emails automatically.** Present drafts only for user review and approval.
