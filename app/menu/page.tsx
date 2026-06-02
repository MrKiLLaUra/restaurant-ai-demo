import type { Metadata } from 'next'
import MenuView from '@/components/views/MenuView'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Seasonal Mediterranean mezze, fish from the coast, charcoal grill and desserts at Limen Restaurant, Limassol.',
}

export default function Page() {
  return <MenuView />
}
