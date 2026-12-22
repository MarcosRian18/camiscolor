import { Gallery } from '@/features/home/components/Gallery'
import { Hero } from '@/features/home/components/Hero'
import { SiteFooter, SiteHeader } from '@/features/site-shell'

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Gallery />
      </main>
      <SiteFooter />
    </>
  )
}
