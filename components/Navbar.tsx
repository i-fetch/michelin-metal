'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Recycle } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A2E0F] shadow-xl shadow-black/30'
          : 'bg-[#0A2E0F]/95 backdrop-blur-md'
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#FFB800] py-1 px-4">
        <div className="container-max flex justify-between items-center text-xs font-semibold text-[#0A2E0F]" style={{ fontFamily: 'Barlow, sans-serif' }}>
          <span>📍 No. 23 Nathan Okafor Street, Awada Obosi, Anambra State, Nigeria</span>
          <a href="mailto:mechelinmetalsnig@gmail.com" className="hidden md:block hover:underline">
            mechelinmetalsnig@gmail.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-max flex items-center justify-between px-4 py-4 mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#FFB800] rounded flex items-center justify-center group-hover:scale-110 transition-transform">
            <Recycle className="w-6 h-6 text-[#0A2E0F]" strokeWidth={2.5} />
          </div>
          <div>
            <div
              className="text-white font-bold text-lg leading-none"
              style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.05em' }}
            >
              MECHELIN METALS
            </div>
            <div className="text-[#FFB800] text-xs tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>
              NIGERIA PVT LTD
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link text-sm font-medium tracking-wide transition-colors ${
                pathname === link.href
                  ? 'text-[#FFB800] active'
                  : 'text-white/80 hover:text-white'
              }`}
              style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.08em' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden lg:block btn-primary text-sm">
            GET A QUOTE
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 hover:text-[#FFB800] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="bg-[#0D3B14] px-4 pb-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-3 px-4 text-sm font-semibold tracking-wide border-b border-white/10 transition-colors ${
                pathname === link.href
                  ? 'text-[#FFB800]'
                  : 'text-white/80 hover:text-[#FFB800]'
              }`}
              style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.08em' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-3 btn-primary text-sm text-center"
          >
            GET A QUOTE
          </Link>
        </nav>
      </div>
    </header>
  )
}
