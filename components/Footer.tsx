import Link from 'next/link'
import { Recycle, MapPin, Mail, Phone, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0A2E0F] text-white">
      {/* CTA Banner */}
      <div className="bg-[#1B5E20] py-12 px-6">
        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-3xl font-bold text-white mb-2"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              READY TO PARTNER WITH US?
            </h3>
            <p className="text-white/70" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Turn your metal waste into value. Contact our team today for bulk sourcing &amp; recycling solutions.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            START TODAY <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#FFB800] rounded flex items-center justify-center">
                <Recycle className="w-6 h-6 text-[#0A2E0F]" strokeWidth={2.5} />
              </div>
              <div>
                <div
                  className="text-white font-bold text-xl leading-none"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  MECHELIN METALS
                </div>
                <div className="text-[#FFB800] text-xs tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  NIGERIA PVT LTD
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Nigeria&apos;s foremost integrated metal recycling company. We leverage advanced capabilities to source, sort, and distribute high-performance recycled raw materials — nationally and globally.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 border border-white/20 rounded flex items-center justify-center text-white/50 hover:text-[#FFB800] hover:border-[#FFB800] transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-bold tracking-widest text-[#FFB800] mb-5 uppercase"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/products', label: 'Our Products' },
                { href: '/services', label: 'Services' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#FFB800] text-sm transition-colors flex items-center gap-2"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  >
                    <ArrowRight size={12} className="text-[#FFB800]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-bold tracking-widest text-[#FFB800] mb-5 uppercase"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={16} className="text-[#FFB800] mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  No. 23 Nathan Okafor Street, Awada Obosi, Anambra State, Nigeria
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="text-[#FFB800] flex-shrink-0" />
                <a
                  href="mailto:mechelinmetalsnig@gmail.com"
                  className="text-white/60 hover:text-[#FFB800] text-sm transition-colors break-all"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  mechelinmetalsnig@gmail.com
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-[#FFB800] flex-shrink-0" />
                <a
                  href="tel:"
                  className="text-white/60 hover:text-[#FFB800] text-sm transition-colors"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  Contact via WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4 px-6">
        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40" style={{ fontFamily: 'Barlow, sans-serif' }}>
          <span>© {currentYear} Mechelin Metals Nigeria PVT LTD. All rights reserved.</span>
          <span>Incorporated 2023 · Metal Recycle Industry · West Africa</span>
        </div>
      </div>
    </footer>
  )
}
