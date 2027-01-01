# Ready-to-Run Query Presets — US Building & Solar Permits

## 1. Solar & Roofing Permits (All 6 Metros)

```json
{
  "cities": ["austin", "nyc", "chicago", "seattle", "san_francisco", "los_angeles"],
  "lookbackDays": 14,
  "tradeCategories": ["solar", "roofing"],
  "maxResults": 40
}
```

## 2. Permits With Contractor Contacts (Austin & Chicago)

```json
{
  "cities": ["austin", "chicago"],
  "lookbackDays": 14,
  "withContractorOnly": true,
  "maxResults": 30
}
```

## 3. High-Value $100k+ Commercial Construction Permits

```json
{
  "cities": ["austin", "nyc", "chicago", "seattle", "san_francisco", "los_angeles"],
  "lookbackDays": 30,
  "commercialOnly": true,
  "minEstimatedCostUsd": 100000,
  "maxResults": 30
}
```

Live pre-configured example pages on Apify Store:
- https://apify.com/open-registry-labs/us-building-solar-permits/examples/us-solar-roofing-permit-leads
- https://apify.com/open-registry-labs/us-building-solar-permits/examples/austin-chicago-contractor-phone-permits
- https://apify.com/open-registry-labs/us-building-solar-permits/examples/high-value-commercial-construction-permits
