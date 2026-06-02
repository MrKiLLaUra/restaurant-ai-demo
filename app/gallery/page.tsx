import type { Metadata } from 'next'
import GalleryView from '@/components/views/GalleryView'

export const metadata: Metadata = { title: 'Gallery', description: 'A look around Limen Restaurant — the room, the terrace and the plates.' }

export default function Page() {
  return <GalleryView />
}
