'use client'

export default function Contact() {
  const email = 'vhadzramos23@gmail.com'
  const emailSubject = encodeURIComponent('Design Project Inquiry')
  const emailBody = encodeURIComponent(
    'Hi Salvador, I would like to discuss a design project.\n\nProject details:\nTimeline:\nBudget:\n\nThanks.'
  )
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${emailSubject}&body=${emailBody}`

  return (
    <section id="contact" className="relative w-full min-h-screen flex items-center justify-center py-20 border-t border-border">
      <div className="w-full px-4 md:px-6">
        <div className="mb-16 animate-enter-up">
          <span className="text-xs tracking-widest text-accent uppercase">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mt-3">
            Contact Salvador Eduardo Ramos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="group bg-card border border-border rounded-lg p-6 hover:border-accent/60 transition animate-enter-up hover-lift"
          >
            <p className="text-xs tracking-widest uppercase text-accent mb-3">Email</p>
            <p className="font-semibold text-foreground group-hover:text-accent transition break-all">{email}</p>
            <p className="text-sm text-muted-foreground mt-3">Click to open Gmail compose.</p>
          </a>

          <div className="bg-card border border-border rounded-lg p-6 animate-enter-up delay-100 hover-lift">
            <p className="text-xs tracking-widest uppercase text-accent mb-3">Phone</p>
            <a href="tel:+639928308519" className="block font-semibold text-foreground hover:text-accent transition">
              0992 830 8519
            </a>
            <a href="tel:+639951914675" className="block font-semibold text-foreground hover:text-accent transition mt-1">
              0995 191 4675
            </a>
          </div>

          <a
            href="https://facebook.com/keromatsu12"
            target="_blank"
            rel="noreferrer"
            className="group bg-card border border-border rounded-lg p-6 hover:border-accent/60 transition animate-enter-up hover-lift"
          >
            <p className="text-xs tracking-widest uppercase text-accent mb-3">Facebook</p>
            <p className="font-semibold text-foreground group-hover:text-accent transition">facebook.com/keromatsu12</p>
            <p className="text-sm text-muted-foreground mt-3">Message or follow for updates.</p>
          </a>

          <a
            href="https://www.behance.net/gallery/244395141/Portfolio-2026"
            target="_blank"
            rel="noreferrer"
            className="group bg-card border border-border rounded-lg p-6 hover:border-accent/60 transition animate-enter-up hover-lift"
          >
            <p className="text-xs tracking-widest uppercase text-accent mb-3">Behance</p>
            <p className="font-semibold text-foreground group-hover:text-accent transition">Portfolio 2026</p>
            <p className="text-sm text-muted-foreground mt-3">View full design portfolio.</p>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 animate-enter-up delay-200">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded hover:opacity-90 transition"
          >
            Send Message via Gmail
          </a>
          <a
            href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
            className="px-8 py-3 border border-border text-foreground font-medium rounded hover:bg-card transition"
          >
            Use Default Mail App
          </a>
        </div>

        <div className="mt-6">
          <p className="text-sm text-muted-foreground">
            For design projects and collaborations, contact me directly through the channels above.
          </p>
        </div>
      </div>
    </section>
  )
}
