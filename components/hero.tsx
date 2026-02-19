'use client'

export default function Hero() {
  return (
    <section id="hero" className="relative w-full pt-32 pb-20 px-6 overflow-hidden">
      {/* Background gradient elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-xs tracking-widest text-accent uppercase">Creative Studio</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight tracking-tight">
              <span className="text-balance">Elevate Your Brand</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Award-winning graphic designer creating premium visual identities and stunning design solutions for creative brands.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded hover:opacity-90 transition">
                View Work
              </button>
              <button className="px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-card transition">
                Contact
              </button>
            </div>
          </div>
          
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-lg blur-3xl" />
            <div className="relative bg-card border border-border rounded-lg overflow-hidden h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-accent mb-4">✦</div>
                <p className="text-muted-foreground">Featured Work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
