# Ready-to-Run Query Presets — UK Visa Sponsor Register

## 1. A-Rated London Skilled Worker Sponsors

```json
{
  "cities": ["London"],
  "routes": ["Skilled Worker"],
  "ratings": ["A rating"],
  "deduplicateByCompany": true,
  "maxResults": 50
}
```

## 2. UK Software & Tech Visa Sponsor Employers

```json
{
  "query": "software",
  "routes": ["Skilled Worker"],
  "ratings": ["A rating"],
  "deduplicateByCompany": true,
  "maxResults": 50
}
```

## 3. UK Scale-up & Global Business Mobility Sponsors

```json
{
  "routes": ["Scale-up", "Global Business Mobility"],
  "deduplicateByCompany": true,
  "maxResults": 50
}
```

Live pre-configured example pages on Apify Store:
- https://apify.com/open-registry-labs/uk-visa-sponsor-leads/examples/london-skilled-worker-visa-sponsors
- https://apify.com/open-registry-labs/uk-visa-sponsor-leads/examples/uk-tech-software-visa-sponsor-employers
- https://apify.com/open-registry-labs/uk-visa-sponsor-leads/examples/uk-scaleup-global-mobility-sponsors
