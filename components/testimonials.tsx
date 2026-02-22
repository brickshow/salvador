'use client'

const testimonials = [
  {
    quote: 'The design work transformed our brand completely. It perfectly captured our vision and resonated with our target audience.',
    author: 'Sarah Chen',
    role: 'Founder, Creative Co.',
    rating: 5
  },
  {
    quote: 'Professional, creative, and detail-oriented. The entire process was seamless and the results exceeded our expectations.',
    author: 'Marcus Johnson',
    role: 'Director, Digital Studios',
    rating: 5
  },
  {
    quote: 'Working with this designer was an absolute pleasure. They brought fresh ideas and executed them flawlessly.',
    author: 'Emma Rodriguez',
    role: 'CEO, Brand Innovation',
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-20 border-t border-border">
      <div className="w-full px-4 md:px-6">
        <div className="mb-16">
          <span className="text-xs tracking-widest text-accent uppercase">Client Feedback</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Loved by Clients
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 flex flex-col justify-between">
              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-accent text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-6">
                <p className="font-bold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-muted-foreground text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
