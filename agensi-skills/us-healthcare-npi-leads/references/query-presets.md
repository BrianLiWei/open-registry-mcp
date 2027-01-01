# Ready-to-Run Query Presets — US Healthcare NPI Registry

## 1. Dental Clinics & Authorized Officials (CA / TX / FL)

```json
{
  "states": ["CA", "TX", "FL"],
  "taxonomies": ["Dentist"],
  "enumerationType": "NPI-2",
  "activeOnly": true,
  "withPhoneOnly": true,
  "maxResults": 30
}
```

## 2. Physical Therapy & Chiropractic Clinics (NPI-2)

```json
{
  "states": ["CA", "NY", "IL"],
  "taxonomies": ["Physical Therapist", "Chiropractor"],
  "enumerationType": "NPI-2",
  "activeOnly": true,
  "withPhoneOnly": true,
  "maxResults": 30
}
```

## 3. Active Independent US Pharmacies

```json
{
  "states": ["TX", "FL"],
  "taxonomies": ["Pharmacy"],
  "enumerationType": "NPI-2",
  "activeOnly": true,
  "withPhoneOnly": true,
  "maxResults": 30
}
```

Live pre-configured example pages on Apify Store:
- https://apify.com/open-registry-labs/us-healthcare-npi-leads/examples/us-dental-clinic-npi-leads
- https://apify.com/open-registry-labs/us-healthcare-npi-leads/examples/physical-therapy-chiropractic-clinic-leads
- https://apify.com/open-registry-labs/us-healthcare-npi-leads/examples/us-independent-pharmacy-npi-directory
