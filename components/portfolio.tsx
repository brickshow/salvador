'use client'

import Link from 'next/link'
import { portfolioProjects } from '@/lib/portfolio-projects'
import GalleryGrid from '@/components/gallery-grid'

export default function Portfolio() {
  const featuredProjects = portfolioProjects.filter((project) => project.featured)
  const moreProjects = portfolioProjects.filter((project) => !project.featured)

  return (
    <section id="portfolio" className="relative w-full min-h-screen flex items-center justify-center py-20 border-t border-border">
      <div className="w-full px-4 md:px-6">
        <div className="mb-16 animate-enter-up">
          <span className="text-xs tracking-widest text-accent uppercase">Selected Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Portfolio & Projects
          </h2>
        </div>
        
        {/* Featured Works */}
        <div className="mb-16 animate-enter-up">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-accent">Featured</h3>
          <GalleryGrid projects={featuredProjects} columns="grid-cols-1 md:grid-cols-3" />
        </div>

        {/* All Works */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6 text-accent">More Work</h3>
          <GalleryGrid projects={moreProjects} columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />
        </div>

        <div className="mt-12 text-center animate-enter-up delay-200">
          <Link
            href="/gallery"
            className="inline-block px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-card transition hover-lift"
          >
            Show All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
