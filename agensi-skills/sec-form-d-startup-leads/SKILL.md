---
name: sec-form-d-startup-leads
description: Fetches newly funded US operating startups from SEC EDGAR Form D filings via Open Registry Labs on Apify, automatically filters out hedge funds and SPVs, ranks leads by completeness and round size, and drafts personalized outreach briefs. Use when the user asks to find newly funded startups, track SEC Form D filings, build VC or B2B outbound lead lists, or monitor Reg D raises before Crunchbase.
summary: Track newly funded US operating startups from SEC Form D filings (hedge funds/SPVs filtered out), score leads, and generate outreach drafts.
version: "1.0.0"
license: MIT
tags:
  - lead-generation
  - startups
  - sec-edgar
  - sales
  - vc
  - apify
  - mcp
keywords:
  - sec form d
  - startup funding leads
  - edgar
  - b2b outbound
  - vc sourcing
  - apify mcp
use_cases:
  - Catch newly funded US startups weeks before TechCrunch or Crunchbase press coverage
  - Build clean B2B SaaS outbound lists targeting recently capitalized CEOs and executives
  - Monitor Seed and Series A Reg D equity filings by state, industry group, and minimum raise
---

# SEC Form D Startup Funding Leads

End-to-end workflow for sourcing newly funded US operating startups directly from official **SEC EDGAR Form D** filings (no hedge funds, no LPs, no SPVs), ranking the best accounts, and drafting personalized first-touch outreach.

> **Disclaimer:** Uses publicly available SEC EDGAR Form D filings via the independent Apify Actor `open-registry-labs/sec-form-d-startup-leads`. Not affiliated with or endorsed by the U.S. Securities and Exchange Commission (SEC).

## Workflow

### Step 1: Clarify ICP & Filters

Before querying live filings, confirm (or infer sensible defaults for) the user's targeting criteria:

- `lookbackDays`: defaults to `7` (use `14` or `30` for narrower states/industries).
- `states`: optional 2-letter US state codes (e.g., `["CA", "NY", "TX"]`).
- `industryGroups`: optional SEC Form D groups (e.g., `["Other Technology", "Biotechnology", "Health Care"]`).
- `minAmountSoldUsd`: optional minimum capital raised (e.g., `250000` or `1000000`).
- `equityOnly`: defaults to `true` to prioritize equity startup rounds.
- `excludePooledInvestmentFunds`: **always default to `true`** unless the user explicitly asks for funds/SPVs.
- `maxResults`: start with `25`–`50` rows to keep runs fast and low-cost.

Consult [references/query-presets.md](references/query-presets.md) for four ready-to-run input configurations.

### Step 2: Pull Live Filings via Apify MCP or REST API

Every Apify account includes **$5/month in free credits** (no credit card required), which covers roughly **1,666 Form D startup leads/month** at standard Pay-Per-Event pricing ($3.00 / 1,000 leads; Gold+ $2.10 / 1,000).

**Option A — Official MCP Server (preferred if MCP is connected):**
- Endpoint: `https://mcp.apify.com/?tools=open-registry-labs/sec-form-d-startup-leads`
- Official MCP Registry ID: `io.github.BrianLiWei/sec-form-d-startup-leads`
- Pass the JSON input object from Step 1 to the `open-registry-labs/sec-form-d-startup-leads` tool.

**Option B — Direct Apify REST API (synchronous JSON response):**
Require the user to provide `APIFY_TOKEN` as an environment variable in their own session.

> **Token Hygiene (Mandatory):** Never print, log, echo, commit, or transmit `APIFY_TOKEN` anywhere except as an `Authorization: Bearer` header sent directly to `https://api.apify.com` or `https://mcp.apify.com`. Always cap spend using `maxTotalChargeUsd` (e.g., `0.25` for a 25–50 row run).

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/open-registry-labs~sec-form-d-startup-leads/run-sync-get-dataset-items?maxTotalChargeUsd=0.25&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "lookbackDays": 7,
    "states": ["CA", "NY", "TX"],
    "excludePooledInvestmentFunds": true,
    "equityOnly": true,
    "minAmountSoldUsd": 250000,
    "maxResults": 25
  }'
```

If `APIFY_TOKEN` is missing and MCP is not connected, pause and tell the user how to obtain a free token at `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP` or run the Actor directly in Apify Store at `https://apify.com/open-registry-labs/sec-form-d-startup-leads`.

### Step 3: Validate & Prioritize Leads

Read [references/output-schema.md](references/output-schema.md) to interpret returned fields accurately.

1. Double-check every row has `industryGroup != "Pooled Investment Fund"` (when `excludePooledInvestmentFunds` is enabled) and preserve leading zeros on `cik` as strings.
2. Sort descending by `leadScore` (0–100), breaking ties by `totalAmountSoldUsd` descending, then `filingDate` descending.
3. Highlight rows that have both `primaryExecutiveName` / `primaryExecutiveTitle` and `phoneNumber` populated — these are immediately actionable for outbound teams.
4. Keep the exact `edgarFilingUrl` on every lead for citation and verification.

### Step 4: Produce the Prospecting Table & Outreach Brief

Format the final output using [templates/outbound-brief.md](templates/outbound-brief.md):

1. **Executive Summary:** Date window, filters applied, count of clean operating startups found, total capital sold, median raise.
2. **Ranked Lead Table:** Company, State, Industry, Amount Sold, Investors, Filing Date, Executive (Title), Phone, `leadScore`, EDGAR Source Link.
3. **Top 3–5 Personalized Outreach Drafts:** For the highest-scoring startups, propose a concise, specific outbound angle tied to their round size, industry, and location, plus a plain-text cold email draft ready for human review.

> **Never send emails automatically.** Present drafts only for user review and approval.
