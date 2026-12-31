# SEC Form D Startup Funding Brief

## Summary
- **Window:** Last {{lookbackDays}} days
- **Filters:** States `{{states}}` | Industries `{{industryGroups}}` | Min Sold `{{minAmountSoldUsd}}` | Pooled Funds Excluded: `true`
- **Results:** {{count}} operating startups | Total Sold: ${{totalSold}} | Top Score: {{topScore}}/100

## Ranked Leads

| Rank | Company | State | Industry | Amount Sold | Investors | Filed | Executive | Phone | Score | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | {{companyName}} | {{state}} | {{industryGroup}} | ${{totalAmountSoldUsd}} | {{totalInvestors}} | {{filingDate}} | {{primaryExecutiveName}} ({{primaryExecutiveTitle}}) | {{phoneNumber}} | {{leadScore}} | [EDGAR]({{edgarFilingUrl}}) |

## Personalized Outreach Drafts (Review Before Sending)

### 1. {{companyName}} — {{primaryExecutiveName}} ({{primaryExecutiveTitle}})
- **Why now:** Recently filed Form D disclosing ${{totalAmountSoldUsd}} raised ({{industryGroup}}, {{state}}) — ahead of typical press announcements.
- **Subject:** Congrats on the recent raise, {{firstName}}
- **Draft:**
  > Hi {{firstName}},
  >
  > Congrats on the momentum at {{companyName}} — saw your recent funding milestone and wanted to reach out quickly while you're scaling.
  >
  > {{oneLineValuePropTailoredToICP}}
  >
  > Worth a brief 10-minute chat next week?
  >
  > Best,
  > {{senderName}}

*Source: Public SEC EDGAR Form D filings retrieved via `open-registry-labs/sec-form-d-startup-leads`. Independent tool; not affiliated with the SEC.*
