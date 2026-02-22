'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-border bg-card/50 animate-enter-up">
      <div className="w-full px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-foreground mb-4">Salvador Eduardo Ramos</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Graphic Designer delivering social media creatives, brand visuals, and marketing design solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-muted-foreground hover:text-accent transition">About</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-accent transition">Services</a></li>
              <li><a href="#portfolio" className="text-muted-foreground hover:text-accent transition">Portfolio</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-accent transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Brand Identity</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Print Design</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Social Media</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Photo Editing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4 uppercase tracking-wide">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://facebook.com/keromatsu12" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent transition">Facebook</a></li>
              <li><a href="https://behance.net/gallery/226665773/Portfolio-2026" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent transition">Behance</a></li>
              <li><a href="mailto:vhadzramos23@gmail.com" className="text-muted-foreground hover:text-accent transition">Email</a></li>
              <li><a href="tel:+639928308519" className="text-muted-foreground hover:text-accent transition">Call</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Salvador Eduardo Ramos. All rights reserved.</p>
          <a
            href="https://studiolaunchweb.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition"
          >
            Powered by: Studio Launch Web
          </a>
        </div>
      </div>
    </footer>
  )
}
