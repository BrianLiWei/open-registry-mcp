# Output Schema — `open-registry-labs/sec-form-d-startup-leads`

Key JSON fields returned per Form D operating-company filing:

| Field | Type | Notes |
| --- | --- | --- |
| `companyName` | string | Legal issuer name from `primary_doc.xml` |
| `cik` | string | SEC Central Index Key (string; preserve leading zeros) |
| `filingDate` | string | ISO date (`YYYY-MM-DD`) when Form D was filed |
| `industryGroup` | string | SEC industry classification (e.g., `Other Technology`, `Biotechnology`, `Health Care`, `Commercial`) |
| `totalOfferingAmountUsd` | number \| null | Total offering target in USD |
| `totalAmountSoldUsd` | number \| null | Capital already sold as of filing date in USD |
| `totalInvestors` | number \| null | Number of participating investors disclosed |
| `state` | string | Two-letter US state/territory code of issuer |
| `phoneNumber` | string \| null | Issuer phone number from Form D header |
| `primaryExecutiveName` | string \| null | First named executive/director from `relatedPersonsList` |
| `primaryExecutiveTitle` | string \| null | Title/relationship (e.g., `Chief Executive Officer`, `Director`) |
| `leadScore` | number | 0–100 actionability score combining recency, capital sold, investor count, and contact completeness |
| `edgarFilingUrl` | string | Direct canonical link to the official SEC EDGAR filing index |

## Prioritization Guide

- **80–100 (Tier A — Act Today):** Fresh filing, substantial capital sold, executive name + phone present.
- **60–79 (Tier B — Enrich & Sequence):** Strong operating startup signal; may benefit from LinkedIn/work-email enrichment before outreach.
- **Below 60 (Tier C — Monitor):** Smaller or incomplete disclosure; keep in CRM watchlist.
