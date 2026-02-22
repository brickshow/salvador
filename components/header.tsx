'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border animate-enter-down">
      <nav className="w-full px-4 md:px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-foreground tracking-tight">
          Salvador Eduardo Ramos
        </Link>
        <ul className="hidden md:flex gap-8 items-center">
          <li><Link href="/#hero" className="text-sm text-muted-foreground hover:text-foreground transition">Home</Link></li>
          <li><Link href="/#about" className="text-sm text-muted-foreground hover:text-foreground transition">About</Link></li>
          <li><Link href="/#services" className="text-sm text-muted-foreground hover:text-foreground transition">Services</Link></li>
          <li><Link href="/#portfolio" className="text-sm text-muted-foreground hover:text-foreground transition">Work</Link></li>
          <li><Link href="/#contact" className="text-sm text-muted-foreground hover:text-foreground transition">Contact</Link></li>
        </ul>
        <Link
          href="/#contact"
          className="hidden md:block px-6 py-2 bg-accent text-accent-foreground text-sm rounded hover:opacity-90 transition"
        >
          Get in Touch
        </Link>
      </nav>
    </header>
  )
}
