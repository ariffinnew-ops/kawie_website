export const COMPANY_EMAIL_PRIMARY = "admin@kawie-digital.com"

export const COMPANY_EMAIL_INQUIRY = "inquiry@kawie-digital.com"

export const COMPANY_EMAILS = [COMPANY_EMAIL_PRIMARY, COMPANY_EMAIL_INQUIRY] as const

export const COMPANY_ADDRESS_LINES = [
  "03-12A Kenwingston,",
  "Business Centre Persiaran,",
  "Bestari Cyber 9 Cyberjaya,",
  "63000 Sepang, Selangor.",
] as const

export const COMPANY_ADDRESS_SINGLE_LINE = COMPANY_ADDRESS_LINES.join(" ")

export const WHATSAPP_E164 = "60177343473"
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_E164}`
export const WHATSAPP_DISPLAY = "+6017 734 3473"

export function whatsappUrl(message?: string): string {
  return message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL
}
