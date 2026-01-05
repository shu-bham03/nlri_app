"use client"
import { Button } from '@/packages/ui'
import Link from 'next/link'
import { BookOpen, Users, Award, Building } from 'lucide-react'
import { useEffect, useState } from 'react'

const stats = [
  { label: 'Years of Excellence', value: '25+', icon: Award },
  { label: 'Expert Faculty', value: '50+', icon: Users },
  { label: 'Academic Programs', value: '10+', icon: BookOpen },
  { label: 'Campus Facilities', value: '15+', icon: Building },
]

export function AboutSection() {

    const images = [
    'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=2000',
    'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=2000',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop',
    'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSUmHtGJYhJIh5aaUqBisNt8M7tB4xosHBLc4h67ZRMlitQ7_eFblRWvfHVQJ0b',
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
              {/* Carousel (simple, client-side) */}
        <div className="mb-5 mx-auto">
          <div className="relative overflow-hidden rounded-lg shadow-md">
            <img
              src={images[index]}
              alt={`Slide ${index + 1}`}
              className="w-full h-56 object-cover sm:h-72 md:h-96"
            />
            <div className="absolute left-2 top-1/2 -translate-y-1/2">
              <button
                aria-label="Previous"
                onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
                className="rounded bg-black/40 p-2 text-white"
              >
                ‹
              </button>
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <button
                aria-label="Next"
                onClick={() => setIndex((i) => (i + 1) % images.length)}
                className="rounded bg-black/40 p-2 text-white"
              >
                ›
              </button>
            </div>
            <div className="absolute left-1/2 bottom-3 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-8 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              About NLRI
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              The National Livelihood Resources Institute is a premier institution dedicated to excellence
              in legal education and research. With a commitment to fostering critical thinking,
              ethical practice, and social responsibility, we prepare our students to become
              leaders in the legal profession.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our state-of-the-art facilities, experienced faculty, and comprehensive curriculum
              ensure that students receive a world-class legal education that prepares them for
              the challenges of the modern legal landscape.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-lg border bg-card p-6 text-center shadow-sm"
                >
                  <div className="rounded-full bg-primary/10 p-3">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
