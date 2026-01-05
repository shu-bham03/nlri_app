import { Hero } from '@/components/sections/hero'
import { CoursesSection } from '@/components/sections/courses-section'
import { FacultySection } from '@/components/sections/faculty-section'
import { NoticesSection } from '@/components/sections/notices-section'
import { EventsSection } from '@/components/sections/events-section'
import { GallerySection } from '@/components/sections/gallery-section'
import { AboutSection } from '@/components/sections/about-section'
import { generateSEO } from '@/lib/seo/meta'
import { generateOrganizationSchema, generateWebsiteSchema } from '@/lib/seo/schema'

export const metadata = generateSEO({
  title: 'Home',
  description: 'National Livelihood Resources Institute - Premier institution for legal education and research',
  keywords: ['law college', 'legal education', 'law courses', 'NLRI', 'National Livelihood Resources Institute'],
})

export const revalidate = 3600 // Revalidate every hour

export default function HomePage() {
  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebsiteSchema()

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <div className="flex flex-col">
        <Hero />
        <AboutSection />
        <CoursesSection />
        {/* <FacultySection /> */}
        <NoticesSection />
        <EventsSection />
        <GallerySection />
      </div>
    </>
  )
}
