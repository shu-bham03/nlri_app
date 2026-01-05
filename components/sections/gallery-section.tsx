import { Button } from '@/packages/ui'
import { getGalleryImages } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export async function GallerySection() {
  const images = await getGalleryImages(6).catch(() => [])

  if (images.length === 0) return null

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Gallery</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Glimpses of life at NLRI
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {images.map((image: any) => {
            const imageUrl = getAssetUrl(image.image)
            
            if (!imageUrl) return null

            return (
              <div
                key={image.id}
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={imageUrl}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-full items-center justify-center p-4">
                    <p className="text-center text-sm font-medium text-white">
                      {image.title}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/gallery">
              View Full Gallery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
