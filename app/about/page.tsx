import type { Metadata } from 'next'
import AboutView from '@/components/views/AboutView'

export const metadata: Metadata = { title: 'About', description: 'The story behind Limen Restaurant — seasonal Mediterranean cooking on the Limassol coast.' }

export default function Page() {
  return <AboutView />
}
