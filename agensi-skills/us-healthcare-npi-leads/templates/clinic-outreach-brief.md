# US Healthcare NPI Clinic Lead Brief

## Territory Summary
- **States:** {{states}} | **Specialties:** {{taxonomies}} | **Entity Type:** {{enumerationType}}
- **Results:** {{count}} active providers | **With Authorized Official:** {{officialCount}} | **With Phone:** {{phoneCount}}

## Ranked Provider Directory

| Rank | NPI | Practice Name | Specialty | Location | Phone | Authorized Official | Title | Score | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `{{npi}}` | {{displayName}} | {{primarySpecialty}} | {{practiceCity}}, {{practiceState}} | {{practicePhone}} | {{authorizedOfficialName}} | {{authorizedOfficialTitle}} | {{leadScore}} | [NPPES]({{nppesProfileUrl}}) |

## B2B Outreach Drafts (Review Before Sending)

### 1. {{displayName}} — {{authorizedOfficialName}} ({{authorizedOfficialTitle}})
- **Phone:** {{authorizedOfficialPhone}} (practice: {{practicePhone}})
- **Subject:** Quick idea for {{displayName}} ({{practiceCity}})
- **Draft:**
  > Hi {{officialFirstName}},
  >
  > Reaching out to leaders of active {{primarySpecialty}} practices in {{practiceCity}}, {{practiceState}}.
  >
  > {{oneLineValueProp}}
  >
  > Open to a quick 10-minute overview next week?
  >
  > Best,
  > {{senderName}}

*Source: Public CMS NPPES v2.1 records retrieved via `open-registry-labs/us-healthcare-npi-leads`. Independent tool; not affiliated with CMS or HHS.*
