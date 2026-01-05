import { generatePageMetadata } from '@/lib/seo/meta'
import { getGalleryImages } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import Image from 'next/image'

export const metadata = generatePageMetadata(
  'Gallery',
  'Explore our photo gallery showcasing campus life and events at NLRI'
)

export const revalidate = 3600

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Gallery</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Glimpses of life, events, and activities at NLRI
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {images.map((image: any) => {
          const imageUrl = getAssetUrl(image.image)
          
          if (!imageUrl) return null

          return (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src={imageUrl}
                alt={image.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white">{image.title}</h3>
                  {image.description && (
                    <p className="mt-1 text-sm text-white/80 line-clamp-2">
                      {image.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {images.length === 0 && (
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">No images in the gallery yet</p>
        </div>
      )}
    </div>
  )
}
