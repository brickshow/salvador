'use client'

import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="relative w-full min-h-screen flex items-center justify-center py-20 border-t border-border">
      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 animate-enter-up">
            <div className="inline-block">
              <span className="text-xs tracking-widest text-accent uppercase">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Salvador Eduardo Ramos
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a graphic designer creating visual solutions for branding, social media, product marketing, and print.
              </p>
              <p>
                My portfolio highlights real client projects built around specific requests, practical communication, and clean visual execution.
              </p>
              <p>
                I focus on clear layouts, strong brand consistency, and designs that are both creative and useful for business goals.
              </p>
            </div>
            <div className="pt-4 space-y-2">
              <p className="text-sm text-accent font-medium">Core Competencies</p>
              <div className="flex flex-wrap gap-2">
                {['Brand Identity', 'Logo Design', 'Print Design', 'Packaging', 'Digital Design', 'Art Direction'].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs border border-border rounded text-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-card border border-border rounded-lg overflow-hidden h-[500px] md:h-[620px] relative">
              <Image
                src="/images/hero/edited.jpg"
                alt="Designer portrait"
                fill
                className="object-cover object-[58%_35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-xs tracking-[0.2em] text-accent uppercase">Salvador Eduardo Ramos</p>
                <p className="text-sm text-foreground/90 mt-2">Concept, craft, and visual storytelling.</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/5 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
