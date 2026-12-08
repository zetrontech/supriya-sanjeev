// Small "Crafted by Zetron Tech" watermark at the bottom of the page; opens WhatsApp.
const MSG = "Hi Zetron Tech! I saw this digital wedding invitation and I'd like to know more about your wedding cards."
export const ZETRON_WHATSAPP = `https://wa.me/918075988090?text=${encodeURIComponent(MSG)}`

export default function Credit() {
  return (
    <a
      href={ZETRON_WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Crafted by Zetron Tech on WhatsApp"
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'inherit', textDecoration: 'none', borderBottom: 'none' }}
    >
      <span>Crafted by</span>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.5z" />
        <path d="M9 8.5c0 3.5 3 6.500 6.5 6.500l1-1.7-2.2-1-1 1c-1.2-.5-2.100-1.400-2.600-2.600l1-1-1-2.200z" />
      </svg>
      <span>Zetron Tech</span>
    </a>
  )
}
