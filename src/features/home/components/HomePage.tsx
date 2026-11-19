import { Gallery } from '@/features/home/components/Gallery'
import { Hero } from '@/features/home/components/Hero'
import { SiteFooter } from '@/features/site-shell/components/SiteFooter'
import { SiteHeader } from '@/features/site-shell/components/SiteHeader'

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
