// Industry categories used to group case studies.
// The homepage "Built for verticals" cards link to /case-studies/?industry=<key>.
// Add a key to a case study's `verticals` list to show it under that category.

export const verticals = [
  { key: 'builders', label: 'Builders & Construction' },
  { key: 'real-estate', label: 'Real Estate' },
  { key: 'clinics', label: 'Clinics & Healthcare' },
  { key: 'manufacturing', label: 'Manufacturing' },
  { key: 'coaching', label: 'Coaching & Education' },
  { key: 'consulting', label: 'Consulting' },
  { key: 'corporate', label: 'Corporate Groups' },
  { key: 'b2b-platforms', label: 'B2B Platforms' },
  { key: 'retail', label: 'Retail & Food Stores' },
] as const;

export type VerticalKey = (typeof verticals)[number]['key'];
export const verticalKeys = verticals.map((v) => v.key) as [VerticalKey, ...VerticalKey[]];
