import type { Metadata } from 'next'
import FaqView from '@/components/views/FaqView'

export const metadata: Metadata = { title: 'FAQ', description: 'Frequently asked questions about Limen Restaurant — reservations, dietary options, parking and more.' }

export default function Page() {
  return <FaqView />
}
