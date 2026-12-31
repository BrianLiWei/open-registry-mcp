# Output Schema — `open-registry-labs/us-sam-gov-contracts`

Key JSON fields returned per federal contract opportunity:

| Field | Type | Notes |
| --- | --- | --- |
| `opportunityId` | string | SAM.gov unique notice identifier |
| `solicitationNumber` | string | Official solicitation / RFP reference number |
| `title` | string | Opportunity title |
| `noticeType` | string | e.g., `Solicitation`, `Combined Synopsis/Solicitation`, `Sources Sought`, `Presolicitation` |
| `department` | string | Top-level federal department (e.g., `DEPT OF DEFENSE`) |
| `agency` | string | Sub-agency or command (e.g., `DEFENSE HEALTH AGENCY (DHA)`) |
| `primaryNaics` | string \| null | 6-digit NAICS industry code |
| `pscCode` | string \| null | Product/Service Code (e.g., `J059`, `DA01`) |
| `setAside` | string \| null | Small business set-aside code (e.g., `SBA`, `8A`, `SDVOSBC`, `WOSB`) |
| `responseDeadline` | string \| null | ISO 8601 deadline timestamp with timezone offset |
| `placeOfPerformanceCity` | string \| null | Performance city (populated when `includeFullDetails: true`) |
| `placeOfPerformanceState` | string \| null | Two-letter performance state code |
| `primaryContactName` | string \| null | Primary Contracting Officer / Specialist name |
| `primaryContactEmail` | string \| null | Direct Contracting Officer email address |
| `primaryContactPhone` | string \| null | Direct Contracting Officer phone number |
| `leadScore` | number | 0–100 completeness & urgency score from Actor |
| `samUrl` | string | Direct canonical `https://sam.gov/opp/.../view` link |
