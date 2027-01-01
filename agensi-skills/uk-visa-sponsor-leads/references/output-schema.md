# Output Schema — `open-registry-labs/uk-visa-sponsor-leads`

Key JSON fields returned per deduplicated UK Home Office sponsor record:

| Field | Type | Notes |
| --- | --- | --- |
| `organisationName` | string | Official registered employer name from GOV.UK CSV |
| `townCity` | string \| null | Town or city |
| `county` | string \| null | County / region |
| `primaryTypeAndRating` | string | Primary license type and rating (e.g., `Worker (A rating)`) |
| `ratings` | string[] | All active ratings held by the organisation |
| `primaryRoute` | string | Primary sponsorship route (e.g., `Skilled Worker`) |
| `routes` | string[] | Deduplicated list of all licensed immigration routes |
| `routeCount` | number | Count of distinct sponsorship routes (hiring maturity signal) |
| `isARated` | boolean | `true` if employer holds an `A rating` |
| `sponsorsSkilledWorker` | boolean | `true` if licensed under the `Skilled Worker` route |
| `registerDate` | string | ISO date of the GOV.UK CSV snapshot (`YYYY-MM-DD`) |
| `sourceCsvUrl` | string | Direct URL to the daily GOV.UK CSV file |
| `sourcePageUrl` | string | Official GOV.UK Register of Licensed Sponsors landing page |
