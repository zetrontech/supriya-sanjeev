// Photographer credit at the very bottom of the page; opens their Instagram.
export const PHOTOGRAPHER_HANDLE = 'venu_photography_25'
export const PHOTOGRAPHER_URL = `https://www.instagram.com/${PHOTOGRAPHER_HANDLE}/`

export default function Credit() {
  return (
    <a
      href={PHOTOGRAPHER_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={`Photography by ${PHOTOGRAPHER_HANDLE} on Instagram`}
      style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 9, color: 'inherit', textDecoration: 'none', borderBottom: 'none', textTransform: 'none', letterSpacing: '.12em' }}
    >
      <span style={{ textTransform: 'uppercase', letterSpacing: '.28em' }}>Photography by</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13 }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
      <span>@{PHOTOGRAPHER_HANDLE}</span>
      </span>
    </a>
  )
}
