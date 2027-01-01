---
name: us-healthcare-npi-leads
description: Searches 8M+ active US healthcare clinics, practices, pharmacies, and clinicians from the official CMS NPPES v2.1 API via Open Registry Labs on Apify, returning authorized official names, phone numbers, fax, taxonomy specialties, and state licenses. Use when the user asks to find dental, chiropractic, physical therapy, or pharmacy leads, query the US NPI Registry, build healthcare B2B outbound lists, or look up clinic authorized officials.
summary: Search 8M+ CMS NPPES v2.1 US healthcare clinics & clinicians with authorized officials, direct phones, specialties, and state licenses.
version: "1.0.0"
license: MIT
tags:
  - lead-generation
  - healthcare
  - sales
  - b2b
  - npi
  - apify
  - mcp
keywords:
  - npi registry api
  - cms nppes leads
  - dental clinic leads
  - healthcare provider directory
  - authorized official phone
  - apify mcp
use_cases:
  - Export active dental, PT, chiropractic, medspa, or pharmacy clinics (NPI-2) with authorized official names and phones
  - Verify individual clinician NPI-1 records, state license numbers, and primary taxonomy codes
  - Build compliant, state-targeted healthcare SaaS, staffing, or medical-supply outbound lists
---

# US Healthcare NPI Registry Leads (CMS v2.1)

End-to-end workflow for querying the official **CMS NPPES v2.1** registry (8M+ US healthcare organizations and individual practitioners), prioritizing active clinics with verified phone numbers and **Authorized Official** decision-makers, and preparing compliant B2B outreach drafts.

> **Disclaimer:** Queries publicly available provider records from CMS NPPES v2.1 via the independent Apify Actor `open-registry-labs/us-healthcare-npi-leads`. Not affiliated with or endorsed by CMS or HHS.

## Workflow

### Step 1: Define Specialty, Geography & Entity Type

Confirm (or infer sensible defaults for) the targeting parameters:

- `states`: array of 2-letter US state codes (defaults to `["CA"]`).
- `taxonomies`: array of taxonomy descriptions or codes (e.g., `["Dentist"]`, `["Physical Therapist"]`, `["Pharmacy"]`).
- `cities`: optional city filter list.
- `postalCodes`: optional ZIP filter list.
- `organizationName`: optional practice name lookup.
- `npiNumbers`: optional exact 10-digit NPI lookup list.
- `enumerationType`: `"NPI-2"` (organizations/clinics, default), `"NPI-1"` (individual practitioners), or `"ALL"`.
- `activeOnly`: keep `true` by default.
- `withPhoneOnly`: set `true` when building cold-call or SMS/sales lists.
- `maxResults`: start with `25`–`50` rows.

Consult [references/query-presets.md](references/query-presets.md) for three ready-to-run JSON presets.

### Step 2: Pull Live Records via Apify MCP or REST API

Every Apify account includes **$5/month in free credits** (no credit card required), covering roughly **2,500 healthcare provider leads/month** at standard Pay-Per-Event pricing ($2.00 / 1,000 leads; Gold+ $1.40 / 1,000).

**Option A — Official MCP Server (preferred if MCP is connected):**
- Endpoint: `https://mcp.apify.com/?tools=open-registry-labs/us-healthcare-npi-leads`
- Official MCP Registry ID: `io.github.BrianLiWei/us-healthcare-npi-leads`
- Glama connector (Healthy, TDQS A): `https://glama.ai/mcp/connectors/io.github.BrianLiWei/us-healthcare-npi-leads`

**Option B — Direct Apify REST API (synchronous JSON):**
Require the user to provide `APIFY_TOKEN` as an environment variable in their own session.

> **Token Hygiene (Mandatory):** Never print, log, echo, commit, or transmit `APIFY_TOKEN` anywhere except as an `Authorization: Bearer` header sent directly to `https://api.apify.com` or `https://mcp.apify.com`. Always cap spend using `maxTotalChargeUsd` (e.g., `0.25`).

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/open-registry-labs~us-healthcare-npi-leads/run-sync-get-dataset-items?maxTotalChargeUsd=0.25&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "states": ["CA", "TX", "FL"],
    "taxonomies": ["Dentist"],
    "enumerationType": "NPI-2",
    "activeOnly": true,
    "withPhoneOnly": true,
    "maxResults": 30
  }'
```

If `APIFY_TOKEN` is missing and MCP is not connected, pause and tell the user how to obtain a free token at `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP` or run the Actor directly on Apify Store at `https://apify.com/open-registry-labs/us-healthcare-npi-leads`.

### Step 3: Validate & Prioritize Clinic Leads

Read [references/output-schema.md](references/output-schema.md) to interpret returned fields accurately.

1. Preserve `npi`, `practiceZip`, and `primaryLicenseNumber` as strings (never coerce to integers).
2. Sort descending by `leadScore` (0–100), prioritizing active `NPI-2` clinics with both `authorizedOfficialName` and `practicePhone` / `authorizedOfficialPhone`.
3. Deduplicate on `npi` and retain exact `nppesProfileUrl` links for verification.

### Step 4: Deliver the Ranked Directory & Outreach Brief

Format the final output using [templates/clinic-outreach-brief.md](templates/clinic-outreach-brief.md):

1. **Territory Summary:** States, specialty filters, active clinics found, count with authorized officials + direct phones.
2. **Ranked Clinic Table:** NPI, Clinic/Provider Name, Specialty, City/State, Practice Phone, Authorized Official (Title), License State, Score, NPPES Link.
3. **Top 3–5 Outreach Drafts:** Respectful B2B scripts addressed to the `authorizedOfficialName` (avoid referencing any patient PHI or HIPAA-sensitive data).

> **Never send emails, faxes, or calls automatically.** Present drafts only for user review and approval.
