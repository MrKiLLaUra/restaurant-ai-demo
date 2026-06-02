'use client'

// Lightweight conversion-tracking shim. In a real build this would forward to
// Google Analytics / a pixel. Here it pushes to window.dataLayer and logs, so
// the wiring (form fills, WhatsApp clicks, chat opens, bookings) is real and
// demonstrable without sending anything anywhere.
type EventName =
  | 'chat_open'
  | 'chat_lead_captured'
  | 'whatsapp_click'
  | 'form_submit'
  | 'booking_request'
  | 'language_change'

export function track(event: EventName, data: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: unknown[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...data, ts: Date.now() })
  if (process.env.NODE_ENV !== 'production') console.debug('[track]', event, data)
}
