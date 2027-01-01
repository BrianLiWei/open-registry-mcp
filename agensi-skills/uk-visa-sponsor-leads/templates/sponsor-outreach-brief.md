# UK Visa Sponsor Target List & Outreach Brief

## Register Snapshot
- **GOV.UK Register Date:** {{registerDate}}
- **Filters:** Query `{{query}}` | Cities `{{cities}}` | Routes `{{routes}}` | Ratings `{{ratings}}`
- **Unique Employers:** {{count}} ({{aRatedCount}} A-rated, {{skilledWorkerCount}} Skilled Worker)

## Ranked Sponsor Table

| Rank | Organisation | City | Rating | Routes | Route Count | Skilled Worker | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | {{organisationName}} | {{townCity}} | {{primaryTypeAndRating}} | {{routes}} | {{routeCount}} | {{sponsorsSkilledWorker}} | [GOV.UK]({{sourcePageUrl}}) |

## Tailored Outreach Drafts (Review Before Sending)

### 1. {{organisationName}} ({{townCity}})
- **License Signal:** {{primaryTypeAndRating}} across {{routeCount}} route(s): {{routes}}.
- **Subject:** {{subjectLine}}
- **Draft:**
  > Hi {{recipientName}},
  >
  > I noticed {{organisationName}} holds an active UK Home Office sponsorship license ({{primaryRoute}} in {{townCity}}) and wanted to share a brief note.
  >
  > {{oneLineCandidateOrRecruitingPitch}}
  >
  > Would it be worth a quick chat this week?
  >
  > Best,
  > {{senderName}}

*Source: Public UK Home Office Register of Licensed Sponsors CSV (`{{registerDate}}`) retrieved via `open-registry-labs/uk-visa-sponsor-leads`. Independent tool; not affiliated with the UK Home Office.*
