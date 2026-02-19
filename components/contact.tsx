'use client'

import { useState } from 'react'

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formState)
    // Reset form
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative w-full py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="text-xs tracking-widest text-accent uppercase">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Let's Create Something Amazing
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Have a project in mind? I'd love to hear about it. Get in touch and let's discuss how I can help bring your vision to life.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Email</h3>
                <a href="mailto:hello@studio.com" className="text-foreground hover:text-accent transition">
                  hello@studio.com
                </a>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Phone</h3>
                <a href="tel:+1234567890" className="text-foreground hover:text-accent transition">
                  +1 (234) 567-890
                </a>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-3">Social Media</h3>
                <div className="flex gap-4">
                  {[
                    { name: 'Instagram', href: '#' },
                    { name: 'LinkedIn', href: '#' },
                    { name: 'Dribbble', href: '#' },
                    { name: 'Twitter', href: '#' }
                  ].map((social) => (
                    <a 
                      key={social.name}
                      href={social.href}
                      className="text-muted-foreground hover:text-accent transition text-sm"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-accent text-accent-foreground font-medium py-3 rounded hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
