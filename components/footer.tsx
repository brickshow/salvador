'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-foreground mb-4">Studio</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium graphic design studio creating beautiful visual identities and designs.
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
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Instagram</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">LinkedIn</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Dribbble</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
