# Open Registry Labs — Official MCP Registry Hub

Standardized [Model Context Protocol (MCP) Registry](https://registry.modelcontextprotocol.io) manifests (`server.json`) for **Open Registry Labs** — five hosted, pure-HTTP public government data MCP servers powered by Apify (`streamable-http`).

Each manifest is published automatically to `registry.modelcontextprotocol.io` via **GitHub Actions OIDC** (`mcp-publisher login github-oidc`), with zero stored secrets. Live docs, cost estimator & MCP config generator: **[https://brianliwei.github.io/](https://brianliwei.github.io/?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp)**.

## Live MCP Servers (`io.github.BrianLiWei/*`)

| Registry ID | Remote MCP Endpoint | Description | Apify Store |
| --- | --- | --- | --- |
| `io.github.BrianLiWei/us-sam-gov-contracts` | `https://mcp.apify.com/?tools=open-registry-labs/us-sam-gov-contracts` | Search 40k+ active US federal RFPs & Contracting Officer emails/phones — no SAM.gov API key needed. | [Store](https://apify.com/open-registry-labs/us-sam-gov-contracts?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=us-sam-gov-contracts) |
| `io.github.BrianLiWei/sec-form-d-startup-leads` | `https://mcp.apify.com/?tools=open-registry-labs/sec-form-d-startup-leads` | Daily US operating startup Form D filings from SEC EDGAR — excludes hedge funds/SPVs, with CEOs. | [Store](https://apify.com/open-registry-labs/sec-form-d-startup-leads?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=sec-form-d-startup-leads) |
| `io.github.BrianLiWei/us-building-solar-permits` | `https://mcp.apify.com/?tools=open-registry-labs/us-building-solar-permits` | Normalized building, solar & commercial permits across Austin, NYC, Chicago, Seattle, SF & LA. | [Store](https://apify.com/open-registry-labs/us-building-solar-permits?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=us-building-solar-permits) |
| `io.github.BrianLiWei/us-healthcare-npi-leads` | `https://mcp.apify.com/?tools=open-registry-labs/us-healthcare-npi-leads` | Search 8M+ CMS NPPES v2.1 clinics & clinicians with authorized officials, phones & state licenses. | [Store](https://apify.com/open-registry-labs/us-healthcare-npi-leads?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=us-healthcare-npi-leads) |
| `io.github.BrianLiWei/uk-visa-sponsor-leads` | `https://mcp.apify.com/?tools=open-registry-labs/uk-visa-sponsor-leads` | Query 140k+ UK Home Office licensed visa sponsors from the daily GOV.UK CSV (deduplicated). | [Store](https://apify.com/open-registry-labs/uk-visa-sponsor-leads?utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=uk-visa-sponsor-leads) |

## Quick MCP Client Configuration

All five servers authenticate via an **Apify API token** passed as a Bearer token ([create an MCP-scoped token here](https://console.apify.com/settings/integrations?createApiToken=true&for=MCP&utm_source=github&utm_medium=readme&utm_campaign=open_registry_mcp&utm_content=mcp_token)). Every Apify account includes $5/month in free credits.

```json
{
  "mcpServers": {
    "sam-gov-contracts": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=open-registry-labs/us-sam-gov-contracts",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Open-Source Companion Repositories & Clay Recipes

- **Clay Data Source & Per-Row Enrichment Recipes** (`1 request = 1 batch import` via native `Import data from Apify Actor` or `HTTP API as Source`; dynamic `{{Domain}}` per-row example included): [`clay-recipes/`](./clay-recipes/) · [Clay Pillar Guide](https://brianliwei.github.io/guides/clay-http-api-enrichment-sec-sam-gov.html)
- **66 Live-Data Vertical Guides & Daily Samples**: [brianliwei.github.io/guides/](https://brianliwei.github.io/guides/) · [Live Sample Filter](https://brianliwei.github.io/#samples)
- **SAM.gov RFP Monitor** (Python/Node CLIs, GitHub Actions, n8n workflow): [BrianLiWei/sam-gov-rfp-monitor](https://github.com/BrianLiWei/sam-gov-rfp-monitor)
- **SEC Form D Funding Tracker** (Python/Node CLIs, GitHub Actions, n8n workflow): [BrianLiWei/sec-form-d-funding-tracker](https://github.com/BrianLiWei/sec-form-d-funding-tracker)

## Disclaimer

Independent tools indexing publicly available government registries (SAM.gov, SEC EDGAR, CMS NPPES, US municipal open-data portals, and UK Home Office CSV). Not affiliated with, endorsed by, or sponsored by GSA, SEC, CMS, any US municipality, or the UK Home Office.
