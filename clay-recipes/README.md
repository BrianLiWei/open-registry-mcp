# Clay HTTP API Enrichment Recipes — Open Registry Labs

Replace expensive **3–5 Clay credits per row** with a single **HTTP API Enrichment Column** powered by Open Registry Labs' pure-HTTP Apify Pay-Per-Event APIs (`$0.002–$0.015/row`, plus **`$5/mo` free Apify credits** with no card required).

## Quick Setup in Any Clay Table (60 Seconds)

1. Grab a scoped Apify API token from `https://console.apify.com/settings/integrations?createApiToken=true&for=MCP`.
2. In your Clay table, click **Add column → Add enrichment → HTTP API**.
3. Configure:
   - **Method**: `POST`
   - **Endpoint**: Use the exact URL from the JSON recipes below (`run-sync-get-dataset-items` returns a clean JSON array immediately).
   - **Headers**:
     - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
     - `Content-Type`: `application/json`
   - **Body**: Paste the JSON template from the matching recipe file.
4. Click **Save & run first 10 rows**, then map returned JSON fields (`companyName`, `primaryContactEmail`, `mxProvider`, `techStack`, `outboundReadinessScore`, etc.) straight into table columns.

## Recipes Included

| File | Actor | Cost vs Clay Credits | Incremental Diff |
| --- | --- | --- | --- |
| [`clay-sec-form-d.json`](./clay-sec-form-d.json) | `sec-form-d-startup-leads` | **`$3.00 / 1k`** (`$2.10` Gold+) | `excludeIds` / `onlyNewSinceLastRun` |
| [`clay-sam-gov-rfps.json`](./clay-sam-gov-rfps.json) | `us-sam-gov-contracts` | **`$2.50 / 1k`** (`$1.75` Gold+) | `excludeIds` / `onlyNewSinceLastRun` |
| [`clay-funded-startup-enricher.json`](./clay-funded-startup-enricher.json) | `funded-startup-outbound-enricher` *(staged Wave 2)* | **`$15.00 / 1k`** (+ `$5` RDAP only when returned) | `excludeIds` |

## Chaining Tip (Cut Bounce Rates to <1%)

For any dataset returning a company website or `domain`, add a second Clay HTTP API column pointing to `open-registry-labs/b2b-email-domain-verifier` (`$0.75 / 1k`, `$0` on invalid syntax) to verify live `MX`, `SPF`, `DMARC`, and tech stack before pushing leads into Smartlead, Instantly, or HubSpot.

## Portal & Live Free Samples

- Interactive Clay / MCP / cURL Config Generator: https://brianliwei.github.io/#setup
- Live 245-Row Filterable Sample Preview: https://brianliwei.github.io/#samples
- Clay Pillar Guide: https://brianliwei.github.io/guides/clay-http-api-enrichment-sec-sam-gov.html
