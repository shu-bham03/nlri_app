'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/packages/ui'
import { ArrowRight, BookOpen, Users, Award, TrendingUp } from 'lucide-react'
import AnimatedGradientText from '../AnimatedGradiantText'

const features = [
  {
    icon: BookOpen,
    title: 'Excellence in Education',
    description: 'Comprehensive legal education programs',
  },
  {
    icon: Users,
    title: 'Expert Faculty',
    description: 'Learn from experienced legal professionals',
  },
  {
    icon: Award,
    title: 'Recognized Degrees',
    description: 'Nationally and internationally accredited',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Strong placement and career support',
  },
]

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background mx-auto bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1562774053-701939374585?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D')",
      }}
    >
      <div className=" mx-auto px-20 py-20 md:py-32 bg-center bg-cover bg-no-repeat inset-0 bg-white/20 dark:bg-black/70">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            National Livelihood Resources Institute
          </h1>
          <p className="mt-6 text-lg font-bold text-muted-foreground md:text-xl">
            <AnimatedGradientText
              speed={100}
              loop={true}
              gradient="linear-gradient(to right, #ffffff, #ffffff)"
              fontSize="1.5rem"
            >
              Dr. C.V. Raman University, Khandwa (CVRUK) has officially partnered with the National
              Livelihood Resources Institute (NLRI), Ratlam to expand its academic and training
              ecosystem. Through this collaboration, A campus as per the MoU, creating new
              opportunities for students across India.
            </AnimatedGradientText>
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/courses">
                Explore Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center rounded-lg border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md relative hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 ease-in-out z-10 p-1 rounded-lg"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
