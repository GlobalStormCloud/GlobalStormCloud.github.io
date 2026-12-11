/*
  FEATURE SWITCHES: the one place to turn prepared features on.
  Both default to false: with them off the built site is identical to the site without the feature.
  How to switch on and off: see "Feature switches" in astro/README.md.
*/
export const features = {
  /** Show the brief Neritic AI band on the Home page (EN + PL). */
  neriticAi: true,
  /** Show every outgoing link to neritic.ai: in the band, in the nav (desktop and mobile menu) and in the footer. Leave false until neritic.ai is live. Has no effect while neriticAi is false. */
  neriticAiLink: true,
} as const;

/*
  VISITOR STATISTICS: Google Analytics 4, loaded only after the visitor agrees in the consent bar
  (components/Consent.astro). Put the measurement ID here ("G-XXXXXXXXXX") to switch it on.
  Empty = off: no consent bar, no cookies, no request to Google.
  The privacy policy follows this switch: content/en/legal.md and content/pl/legal.md hold both versions
  between "analytics:on" / "analytics:off" markers, and components/pages/LegalPage.astro keeps the right one.
*/
export const analytics = {
  ga4Id: 'G-M2N1SW21M1',
} as const;

/** The one test every outgoing neritic.ai link uses: the link switch counts only while the band switch is on. */
export const showNeriticLink: boolean = features.neriticAi && features.neriticAiLink;
