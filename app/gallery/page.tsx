'use client'

import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import GalleryGrid from '@/components/gallery-grid'
import { galleryProjects } from '@/lib/portfolio-projects'

export default function GalleryPage() {
  return (
    <div className="dark w-full min-h-screen bg-background text-foreground">
      <Header />
      <main className="min-h-screen pt-28 pb-20 flex items-center justify-center animate-enter-up">
        <section className="w-full px-4 md:px-6">
          <div className="mb-12 animate-enter-up">
            <div className="flex justify-end mb-6">
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-accent text-accent-foreground hover:opacity-90 transition"
              >
                <span aria-hidden="true">←</span>
                Back to Portfolio
              </Link>
            </div>
            <span className="text-xs tracking-widest text-accent uppercase">Complete Collection</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3">Full Project Gallery</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Browse the full set of portfolio pages. Click any project to open a larger professional preview modal.
            </p>
          </div>
          <GalleryGrid projects={galleryProjects} columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
        </section>
      </main>
      <Footer />
    </div>
  )
}
