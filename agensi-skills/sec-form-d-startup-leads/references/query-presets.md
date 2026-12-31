# Ready-to-Run Query Presets — SEC Form D

## 1. Newly Funded CA / NY / TX Tech Startups (Seed–Series A)

```json
{
  "lookbackDays": 7,
  "states": ["CA", "NY", "TX"],
  "industryGroups": ["Other Technology"],
  "excludePooledInvestmentFunds": true,
  "equityOnly": true,
  "minAmountSoldUsd": 250000,
  "maxResults": 30
}
```

## 2. US Biotech & Healthcare Raises (Last 14 Days)

```json
{
  "lookbackDays": 14,
  "industryGroups": ["Biotechnology", "Health Care", "Pharmaceuticals"],
  "excludePooledInvestmentFunds": true,
  "equityOnly": true,
  "minAmountSoldUsd": 500000,
  "maxResults": 30
}
```

## 3. High-Velocity $1M+ Weekly Startup Raises (All States)

```json
{
  "lookbackDays": 7,
  "excludePooledInvestmentFunds": true,
  "equityOnly": true,
  "minAmountSoldUsd": 1000000,
  "maxResults": 50
}
```

## 4. Broad Operating-Company Digest (Last 3 Days)

```json
{
  "lookbackDays": 3,
  "excludePooledInvestmentFunds": true,
  "equityOnly": true,
  "maxResults": 25
}
```

Live pre-configured example pages on Apify Store:
- https://apify.com/open-registry-labs/sec-form-d-startup-leads/examples/california-tech-startup-funding-leads
- https://apify.com/open-registry-labs/sec-form-d-startup-leads/examples/us-biotech-healthcare-form-d-filings
- https://apify.com/open-registry-labs/sec-form-d-startup-leads/examples/weekly-us-seed-series-a-startup-leads
