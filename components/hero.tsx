'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      <Image
        src="/images/hero/edited.jpg"
        alt="Hero background"
        fill
        priority
        className="object-cover object-[82%_35%] opacity-20"
      />
      <div className="absolute inset-0 bg-background/75" />

      {/* Background gradient elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl -z-10" />
      
      <div className="w-full px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="max-w-3xl space-y-6 animate-enter-up">
            <div className="inline-block">
              <span className="text-xs tracking-widest text-accent uppercase">Salvador Eduardo Ramos</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight tracking-tight">
              <span className="text-balance">Graphic Designer Portfolio</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Graphic designer focused on social media design, branding, and marketing visuals tailored to client needs and brand identity.
            </p>
            <div className="flex gap-4 pt-4">
              <Link
                href="/#portfolio"
                className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded hover:opacity-90 transition"
              >
                View Work
              </Link>
              <Link
                href="/#contact"
                className="px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-card transition"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="w-full">
            <div className="relative h-[420px] md:h-[520px] rounded-xl overflow-hidden border border-border bg-card/40">
              <Image
                src="/images/portfolio/page-10.jpg"
                alt="Featured work showcase"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
