'use client'

const services = [
  {
    title: 'Logo & Brand Identity',
    description: 'Distinctive logos and complete brand systems that capture your essence and stand out in the market.',
    icon: '◆'
  },
  {
    title: 'Social Media Design',
    description: 'Eye-catching graphics and templates designed to boost engagement and grow your social presence.',
    icon: '✦'
  },
  {
    title: 'Posters & Marketing Materials',
    description: 'Compelling visual content for print and digital campaigns that drive results and tell your story.',
    icon: '●'
  },
  {
    title: 'Photo Editing & Retouching',
    description: 'Professional image enhancement and retouching to make your visuals shine and impress.',
    icon: '◇'
  },
  {
    title: 'Packaging Design',
    description: 'Strategic packaging solutions that enhance shelf appeal and reflect your brand values.',
    icon: '▲'
  },
  {
    title: 'Print Design',
    description: 'High-quality print collateral from business cards to brochures that make lasting impressions.',
    icon: '✧'
  }
]

export default function Services() {
  return (
    <section id="services" className="relative w-full min-h-screen flex items-center justify-center py-20 border-t border-border">
      <div className="w-full px-4 md:px-6">
        <div className="mb-16 animate-enter-up">
          <span className="text-xs tracking-widest text-accent uppercase">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Comprehensive Design Services
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-lg p-8 hover:border-accent/50 transition hover:bg-card/80 cursor-pointer animate-enter-up hover-lift"
            >
              <div className="text-3xl mb-4 text-accent group-hover:scale-110 transition">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
