# Output Schema — `open-registry-labs/us-healthcare-npi-leads`

Key JSON fields returned per CMS NPPES v2.1 record:

| Field | Type | Notes |
| --- | --- | --- |
| `npi` | string | 10-digit National Provider Identifier (string) |
| `enumerationType` | string | `NPI-2` (organization/clinic) or `NPI-1` (individual) |
| `status` | string | `A` for Active |
| `displayName` | string | Standardized clinic or clinician display name |
| `organizationName` | string \| null | Legal org name (`NPI-2`) |
| `firstName` / `lastName` / `credential` | string \| null | Clinician details (`NPI-1`) |
| `primarySpecialty` | string \| null | Primary taxonomy specialty description |
| `primaryTaxonomyCode` | string \| null | Official NUCC taxonomy code |
| `primaryLicenseNumber` | string \| null | State license number (string) |
| `primaryLicenseState` | string \| null | 2-letter licensing state |
| `practiceStreet1` / `practiceCity` / `practiceState` / `practiceZip` | string \| null | Primary practice location |
| `practicePhone` / `practiceFax` | string \| null | Front-desk phone and fax |
| `authorizedOfficialName` | string \| null | Named authorized official (`NPI-2` decision-maker) |
| `authorizedOfficialTitle` | string \| null | Title (e.g., `Owner`, `President`, `Managing Partner`) |
| `authorizedOfficialPhone` | string \| null | Direct authorized official phone number |
| `leadScore` | number | 0–100 completeness & outreach readiness score |
| `nppesProfileUrl` | string | Official CMS NPPES registry verification link |
