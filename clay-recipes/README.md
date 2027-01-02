# Clay Data Source & Enrichment Recipes — Open Registry Labs

Replace expensive **3–5 Clay credits per row** with Open Registry Labs' pure-HTTP Apify Pay-Per-Event APIs (`$0.002–$0.015/row`, plus **`$5/mo` free Apify credits** with no card required).

> **⚠️ Cost Safety Warning: Source vs. Per-Row Enrichment**
>
> Static bulk lead lists (**SEC Form D**, **SAM.gov**, **US Permits**, **Healthcare NPI**, **UK Visa Sponsors**, and **Funded Startup Outbound Enricher**) **MUST** be imported as a **Clay Source (`1 request → 1 batch table import`, 1 row per lead)**.
>
> **Never** paste a static query into a per-row **HTTP API Enrichment Column** or click `Save & run first 10 rows` on a static query — doing so fires **10 identical Actor runs**, bills **10× duplicate leads** (e.g., 250 identical rows instead of 25), and crams the JSON array into a single cell instead of creating separate rows.
>
> Only use a per-row Enrichment column when the JSON body substitutes a dynamic row token like `"inputs": ["{{Domain}}"]` (see **Option C** below).

---

## Option A (Recommended — All Clay Plans incl. Free & Launch): Native `Import data from Apify Actor`

Clay includes native Apify actions on **all plans** (Bring Your Own Apify API key — zero extra Clay data credits):

1. Grab a scoped Apify token from `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP`.
2. In Clay: **Settings → Connections → Add Connection → Apify** and paste your token once.
3. In a new or existing workbook: **Actions → View all sources → Import data from Apify Actor**.
4. Pick the Open Registry Labs Actor (e.g., `open-registry-labs/sec-form-d-startup-leads`), paste only the `"body"` JSON object from one of the **Source** recipes below, preview, and import.
5. **Result**: **1 Actor run → 1 clean batch table** (one row per lead).

---

## Option B (Clay Growth & Enterprise): `HTTP API as Source`

Prefer explicit HTTP payloads or `run-sync-get-dataset-items`? Use Clay's **HTTP API as Source** (NOT the per-row HTTP API enrichment column):

1. **Actions → View all sources → Import data from an HTTP API**.
2. **Account (required & encrypted)**: Create or select a saved **HTTP API (Headers)** account with:
   - Key: `Authorization`
   - Value: `Bearer YOUR_APIFY_TOKEN`
   *(Never paste raw tokens inside plain-text column headers where collaborators can read them.)*
3. **Request**:
   - **Method**: `POST`
   - **Endpoint**: Use the recipe's `url` (`.../run-sync-get-dataset-items`)
   - **Header**: `Content-Type: application/json`
   - **Body**: Paste the recipe's `"body"` JSON verbatim.
4. **Results path**: **Leave blank** (Apify `run-sync-get-dataset-items` returns a **root-level JSON array** `[...]`, not `{ "items": [...] }`).
5. **Preview & Import**: Map the `recommendedMappedColumns` fields to table columns and import (`1 request = N clean rows`).

---

## Option C (True Per-Row Enrichment — Only with Dynamic `{{Column}}` Tokens)

Use **`clay-b2b-domain-verifier-per-row.json`** *(for Wave-2 Actor `#6 b2b-email-domain-verifier`)* **only** when enriching domains/emails already sitting in a Clay table:

1. **Turn OFF `Auto-update`** before saving while you verify your mapping.
2. **Add column → Add enrichment → HTTP API** (or native Apify → **Run Apify Actor**).
3. Bind your saved **HTTP API (Headers)** account, set `Method: POST`, and map `"inputs": ["{{Domain}}"]` (or `{{Work Email}}`) with `"maxResults": 1`.
4. Test on **1–3 distinct rows** first to confirm each request sends a different domain and returns 1 record (`$0.75/1k`, `$0` on invalid syntax; `+$1.20/1k` only when homepage HTML enriches successfully).

---

## Recipes Included

| File | Actor | Clay Mode | Cost vs Clay Credits | Incremental Diff |
| --- | --- | --- | --- | --- |
| [`clay-sec-form-d.json`](./clay-sec-form-d.json) | `sec-form-d-startup-leads` | **Source** (`1 req → N rows`) | **`$3.00 / 1k`** (`$2.10` Gold+) | `excludeIds` / `onlyNewSinceLastRun` |
| [`clay-sam-gov-rfps.json`](./clay-sam-gov-rfps.json) | `us-sam-gov-contracts` | **Source** (`1 req → N rows`) | **`$2.50 / 1k`** (`$1.75` Gold+) | `excludeIds` / `onlyNewSinceLastRun` |
| [`clay-funded-startup-enricher.json`](./clay-funded-startup-enricher.json) | `funded-startup-outbound-enricher` *(staged Wave 2)* | **Source** (`1 req → N rows`) | **`$15.00 / 1k`** (+ `$5` RDAP when returned) | `excludeIds` |
| [`clay-b2b-domain-verifier-per-row.json`](./clay-b2b-domain-verifier-per-row.json) | `b2b-email-domain-verifier` *(staged Wave 2)* | **Per-Row Enrichment** (`1 row → 1 lookup`) | **`$0.75 / 1k`** (+ `$1.20` website enrich) | Dynamic `{{Domain}}` |

## Zero-Credit Local Mock Verification

Run the built-in Node.js mock verifier (zero Apify credits used) to assert that every Source recipe fires **exactly 1 `POST` per batch import** with a root JSON array and every Enrichment recipe contains dynamic `{{...}}` row tokens:

```bash
node verify-clay-recipes.mjs
```

## Portal & Live Free Samples

- Interactive Clay Source / MCP / cURL Config Generator: https://brianliwei.github.io/#setup
- Live 245-Row Filterable Sample Preview: https://brianliwei.github.io/#samples
- Clay Pillar Guide: https://brianliwei.github.io/guides/clay-http-api-enrichment-sec-sam-gov.html
