# Output Schema — `open-registry-labs/us-building-solar-permits`

Normalized JSON fields returned across Austin, NYC, Chicago, Seattle, San Francisco, and Los Angeles:

| Field | Type | Notes |
| --- | --- | --- |
| `cityKey` | string | One of `austin`, `nyc`, `chicago`, `seattle`, `san_francisco`, `los_angeles` |
| `city` | string | Human-readable metro name |
| `state` | string | 2-letter US state code |
| `permitNumber` | string | Official municipal permit identifier |
| `issueDate` | string \| null | ISO date when permit was issued |
| `filedDate` | string \| null | ISO date when permit was filed |
| `status` | string \| null | Municipal permit status |
| `permitType` | string \| null | Normalized permit type |
| `propertyClass` | string \| null | e.g., `Commercial`, `Residential` |
| `tradeCategories` | string[] | Detected trades (`solar`, `roofing`, `hvac`, `electrical`, `plumbing`, etc.) |
| `workDescription` | string \| null | Cleaned scope of work description |
| `estimatedCostUsd` | number \| null | Disclosed project valuation in USD |
| `address` | string \| null | Project street address |
| `zipCode` | string \| null | String ZIP code (preserve leading zeros) |
| `contractorCompany` | string \| null | Licensed contractor firm name (where published by city portal) |
| `contractorName` | string \| null | Named contractor contact |
| `contractorPhone` | string \| null | Direct contractor phone number |
| `ownerName` | string \| null | Property owner name (where published) |
| `leadScore` | number | 0–100 actionability score |
| `sourcePortalUrl` | string | Official municipal open-data portal link |
