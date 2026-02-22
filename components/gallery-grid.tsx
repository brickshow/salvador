'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { PortfolioProject } from '@/lib/portfolio-projects'

type GalleryGridProps = {
  projects: PortfolioProject[]
  columns?: string
}

export default function GalleryGrid({
  projects,
  columns = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
}: GalleryGridProps) {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null)

  return (
    <>
      <div className={`grid ${columns} gap-4`}>
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setActiveProject(project)}
            className="group relative overflow-hidden rounded-lg border border-border bg-card text-left animate-enter-up hover-lift"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-[11px] tracking-[0.16em] uppercase text-accent">{project.category}</p>
                <p className="text-sm font-semibold text-foreground mt-1 line-clamp-1">{project.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-sm p-4 md:p-8 animate-enter-up"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="mx-auto h-full max-w-6xl rounded-xl border border-border bg-card overflow-hidden grid grid-cols-1 lg:grid-cols-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative lg:col-span-3 min-h-[300px]">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                className="object-contain bg-black/40"
              />
            </div>
            <div className="lg:col-span-2 p-6 md:p-8 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-accent">{activeProject.category}</p>
                  <h3 className="text-2xl font-bold text-foreground mt-2">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="h-9 w-9 rounded border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition"
                  aria-label="Close project modal"
                >
                  X
                </button>
              </div>
              <p className="text-muted-foreground mt-6 leading-relaxed">{activeProject.description}</p>
              <div className="mt-auto pt-6">
                <p className="text-xs text-muted-foreground">Click outside the modal to close.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
