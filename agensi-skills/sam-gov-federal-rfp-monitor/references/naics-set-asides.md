# Common GovCon NAICS, Set-Aside Codes & Query Presets

## Frequent NAICS Codes
- `541511` — Custom Computer Programming Services
- `541512` — Computer Systems Design Services (Cybersecurity, Cloud, IT Integration)
- `541519` — Other Computer Related Services (IT VAR / Software)
- `541330` — Engineering Services
- `541611` — Administrative & General Management Consulting
- `561210` — Facilities Support Services
- `236220` — Commercial and Institutional Building Construction

## SBA Set-Aside Codes
- `SBA` — Total Small Business Set-Aside
- `8A` — 8(a) Business Development Program
- `SDVOSBC` — Service-Disabled Veteran-Owned Small Business (SDVOSB)
- `WOSB` — Women-Owned Small Business
- `HZC` — Historically Underutilized Business Zone (HUBZone)

## Ready-to-Run JSON Presets

### 1. Active Cybersecurity & IT RFPs
```json
{
  "query": "cybersecurity",
  "activeOnly": true,
  "naicsCodes": ["541512", "541511"],
  "includeFullDetails": true,
  "maxResults": 25
}
```

### 2. Small Business Set-Aside Contracts
```json
{
  "activeOnly": true,
  "setAsides": ["SBA", "8A", "SDVOSBC", "WOSB"],
  "includeFullDetails": true,
  "maxResults": 30
}
```

### 3. Early Sources Sought & Presolicitations
```json
{
  "activeOnly": true,
  "noticeTypes": ["Sources Sought", "Presolicitation"],
  "includeFullDetails": true,
  "maxResults": 30
}
```

Live pre-configured example pages on Apify Store:
- https://apify.com/open-registry-labs/us-sam-gov-contracts/examples/sam-gov-cybersecurity-it-rfps
- https://apify.com/open-registry-labs/us-sam-gov-contracts/examples/sam-gov-small-business-set-aside-contracts
- https://apify.com/open-registry-labs/us-sam-gov-contracts/examples/sam-gov-sources-sought-early-leads
