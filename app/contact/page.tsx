import type { Metadata } from 'next'
import ContactView from '@/components/views/ContactView'

export const metadata: Metadata = { title: 'Reserve & Contact', description: 'Book a table at Limen Restaurant, Limassol, or get in touch. Hours, location and contact details.' }

export default function Page() {
  return <ContactView />
}
