/*
 * Facts the policy pages fill in. Every `null` shows on the page as "[to be confirmed]".
 * Fill each one in (and have a lawyer review the pages) before publishing the app.
 * The support email comes from NUXT_PUBLIC_CONTACT_EMAIL.
 */
export const legalFacts = {
  /** Date shown as "Last updated". Change it whenever the wording changes. */
  updated: '2026-12-22',
  /** Legal name of the company or owner that runs Shakshat. */
  company: null as string | null,
  /** Registered business address. */
  address: null as string | null,
  /** Name of the person who handles privacy complaints (grievance officer). */
  grievanceOfficer: null as string | null,
  /** Where the app's servers and backups are, e.g. "India (Mumbai)". */
  serverRegion: null as string | null,
  /** Outside services that handle app data, e.g. "DigitalOcean (server hosting), Firebase Crashlytics (crash reports)". */
  providers: null as string | null,
  /** Days to finish a deletion request. */
  deleteDays: null as number | null,
  /** Days until deleted data is gone from backups. */
  backupDays: null as number | null,
  /** Days server logs are kept. */
  logDays: null as number | null,
  /** Days to reply to a privacy request or complaint. */
  replyDays: null as number | null,
  /** City whose courts handle disputes, e.g. "Ahmedabad, Gujarat". */
  courtCity: null as string | null,
}
