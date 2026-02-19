'use client'

export default function About() {
  return (
    <section id="about" className="relative w-full py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-xs tracking-widest text-accent uppercase">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Creative Vision & Design Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With over 8 years of experience in graphic design, I've helped dozens of brands establish their visual identity and connect with their audience through compelling design.
              </p>
              <p>
                My approach combines strategic thinking with creative excellence. I believe great design isn't just about aesthetics—it's about solving problems and telling stories that resonate.
              </p>
              <p>
                Specializing in brand identity, print design, and digital experiences, I work closely with clients to understand their vision and bring it to life with precision and creativity.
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
            <div className="bg-card border border-border rounded-lg overflow-hidden h-96 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
              <div className="text-center relative z-10">
                <div className="text-6xl font-bold text-accent/50 mb-4">◆</div>
                <p className="text-muted-foreground">Designer Portrait</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/5 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
