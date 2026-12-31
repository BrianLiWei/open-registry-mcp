# SAM.gov Federal RFP Go / No-Go Brief

## Summary
- **Search Profile:** Keywords `{{query}}` | NAICS `{{naicsCodes}}` | Set-Asides `{{setAsides}}`
- **Breakdown:** {{goCount}} GO | {{conditionalCount}} CONDITIONAL | {{noGoCount}} NO-GO

## Ranked Opportunity Matrix

| Decision | Fit Score | Sol # | Agency | Type | NAICS | Set-Aside | Deadline | PoP | CO Contact | Link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| {{decision}} | {{fitScore}}/100 | {{solicitationNumber}} | {{agency}} | {{noticeType}} | {{primaryNaics}} | {{setAside}} | {{responseDeadline}} | {{placeOfPerformanceState}} | {{primaryContactName}} (`{{primaryContactEmail}}`) | [SAM.gov]({{samUrl}}) |

## Contracting Officer Capability Inquiry Drafts (Review Before Sending)

### 1. {{solicitationNumber}} — {{title}}
- **To:** {{primaryContactName}} `<{{primaryContactEmail}}>`
- **Subject:** Capability Inquiry — {{solicitationNumber}} ({{shortTitle}})
- **Draft:**
  > Dear {{contactLastName}},
  >
  > I am reaching out regarding **{{solicitationNumber}}** (*{{title}}*, NAICS {{primaryNaics}}). {{companyName}} holds relevant past performance in {{coreCapabilitySummary}}{{setAsideEligibilityLine}}.
  >
  > We are evaluating a response ahead of the {{responseDeadline}} deadline and would appreciate confirming:
  > 1. {{focusedQuestion1}}
  > 2. {{focusedQuestion2}}
  >
  > Happy to share our one-page Capability Statement at your convenience.
  >
  > Respectfully,
  > {{senderName}}
  > {{companyName}} | UEI: {{uei}} | CAGE: {{cage}}

*Source: Public SAM.gov notices retrieved via `open-registry-labs/us-sam-gov-contracts`. Independent tool; not affiliated with GSA or the U.S. government.*
