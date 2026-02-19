'use client'

import { useState } from 'react'

const works = [
  {
    id: 1,
    title: 'Brand Identity System',
    category: 'Branding',
    description: 'Complete brand identity including logo, color palette, and guidelines.',
    featured: true
  },
  {
    id: 2,
    title: 'Social Campaign',
    category: 'Social Media',
    description: 'Integrated social media design for product launch.',
    featured: true
  },
  {
    id: 3,
    title: 'Packaging Design',
    category: 'Packaging',
    description: 'Luxury packaging solution for premium product line.',
    featured: true
  },
  {
    id: 4,
    title: 'Marketing Collateral',
    category: 'Print',
    description: 'Complete set of marketing materials and collateral.'
  },
  {
    id: 5,
    title: 'Photo Retouching Series',
    category: 'Photography',
    description: 'Professional photo editing and enhancement portfolio.'
  },
  {
    id: 6,
    title: 'Digital Assets',
    category: 'Digital',
    description: 'Custom digital design elements and illustrations.'
  }
]

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="portfolio" className="relative w-full py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="text-xs tracking-widest text-accent uppercase">Selected Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Portfolio & Projects
          </h2>
        </div>
        
        {/* Featured Works */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-accent">Featured</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {works.filter(w => w.featured).map((work) => (
              <div
                key={work.id}
                className="group relative overflow-hidden rounded-lg border border-border bg-card cursor-pointer"
                onMouseEnter={() => setHoveredId(work.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-transparent flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
                  <div className="relative z-10 text-center">
                    <div className="text-5xl text-accent/50 mb-2">⬚</div>
                    <p className="text-muted-foreground text-sm">Work Sample</p>
                  </div>
                  {hoveredId === work.id && (
                    <div className="absolute inset-0 bg-accent/10 backdrop-blur-sm flex items-center justify-center">
                      <button className="px-6 py-2 bg-accent text-accent-foreground text-sm font-medium rounded">
                        View Project
                      </button>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <span className="text-xs text-accent tracking-widest uppercase">{work.category}</span>
                  <h3 className="text-lg font-bold text-foreground mt-2 group-hover:text-accent transition">
                    {work.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {work.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Works */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-6 text-accent">More Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {works.filter(w => !w.featured).map((work) => (
              <div
                key={work.id}
                className="group relative overflow-hidden rounded-lg border border-border bg-card/50 hover:bg-card/80 cursor-pointer transition p-6"
              >
                <div className="mb-4 h-40 bg-gradient-to-br from-accent/15 to-transparent rounded flex items-center justify-center">
                  <div className="text-3xl text-accent/50">□</div>
                </div>
                <span className="text-xs text-accent tracking-widest uppercase">{work.category}</span>
                <h3 className="text-base font-bold text-foreground mt-2 group-hover:text-accent transition">
                  {work.title}
                </h3>
                <p className="text-muted-foreground text-xs mt-2">
                  {work.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-card transition">
            View All Work
          </button>
        </div>
      </div>
    </section>
  )
}
