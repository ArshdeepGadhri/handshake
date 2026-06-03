/**
 * Central branding configuration.
 *
 * All user-facing brand strings and assets are sourced from here so the app
 * can be white-labeled without touching component code. Override any value
 * through the corresponding `NEXT_PUBLIC_BRAND_*` environment variable
 * (these are inlined at build time and safe to read in both server and
 * client components).
 */
export const brand = {
  /** Short product name, e.g. shown in PWA install prompts. */
  name: process.env.NEXT_PUBLIC_BRAND_NAME ?? 'Handshake',
  /** Full application title, used in metadata <title> and the manifest. */
  appName: process.env.NEXT_PUBLIC_BRAND_APP_NAME ?? 'Handshake AI CRM',
  /** Short marketing tagline shown beneath the logo. */
  tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE ?? 'AI-Powered Networking CRM',
  /** Longer description for metadata and the manifest. */
  description:
    process.env.NEXT_PUBLIC_BRAND_DESCRIPTION ??
    'AI-powered conference networking CRM for effortless contact management.',
  /** Path (under /public) to the primary logo mark. */
  logo: process.env.NEXT_PUBLIC_BRAND_LOGO ?? '/logo.svg',
  /** Prefix used when generating exported file names. */
  exportPrefix: process.env.NEXT_PUBLIC_BRAND_EXPORT_PREFIX ?? 'contacts',
  /** Example event name used in the "where did you meet" placeholder. */
  exampleEvent: process.env.NEXT_PUBLIC_BRAND_EXAMPLE_EVENT ?? 'the conference',
} as const;
