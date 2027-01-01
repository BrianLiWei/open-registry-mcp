# US Building & Solar Permits Lead Brief

## Market Snapshot
- **Cities:** {{cities}} | **Window:** Last {{lookbackDays}} days
- **Total Permits:** {{count}} | **Disclosed Valuation Total:** ${{totalValuation}} | **With Contractor Phone:** {{phoneCount}}

## Ranked Permit Pipeline

| Rank | City | Permit # | Issued | Trades | Est. Cost | Address | Contractor | Phone | Score | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | {{city}} | {{permitNumber}} | {{issueDate}} | {{tradeCategories}} | ${{estimatedCostUsd}} | {{address}} | {{contractorCompany}} | {{contractorPhone}} | {{leadScore}} | [Portal]({{sourcePortalUrl}}) |

## Personalized Contractor Outreach Drafts (Review Before Sending)

### 1. {{contractorCompany}} — Permit {{permitNumber}} ({{city}})
- **Context:** {{workDescription}} (est. ${{estimatedCostUsd}}, issued {{issueDate}}).
- **Subject:** Quick note regarding {{address}} ({{permitNumber}})
- **Draft:**
  > Hi {{contactName}},
  >
  > Saw your team's recent permit (`{{permitNumber}}`) at {{address}} in {{city}} and wanted to reach out briefly.
  >
  > {{oneLineSupplyOrServiceOffer}}
  >
  > Happy to send over specs or availability if helpful for this job.
  >
  > Best,
  > {{senderName}}

*Source: Public municipal open-data portals retrieved via `open-registry-labs/us-building-solar-permits`. Independent tool; not affiliated with any city government.*
