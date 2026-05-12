import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  Recycle,
  ShieldCheck,
  TrendingUp,
  Truck,
  Zap,
} from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: "Nigeria's #1 Metal Recycling Company",
}

const stats = [
  { number: '10+', label: 'Years in Industry', suffix: '' },
  { number: '100+', label: 'Tonnes Processed', suffix: 'K' },
  { number: '50+', label: 'B2B Partners', suffix: '' },
  { number: '2', label: 'Continents Served', suffix: '+' },
]

const highlights = [
  { icon: Recycle, title: 'Full-Cycle Recycling', text: 'End-to-end metal processing from sourcing through baling to distribution.' },
  { icon: Globe, title: 'Global Distribution', text: 'National and international supply of high-performance recycled raw materials.' },
  { icon: ShieldCheck, title: 'Quality Assured', text: 'Every batch sorted, verified and packaged to meet manufacturer specifications.' },
  { icon: Truck, title: 'Reliable Logistics', text: 'Dependable delivery timelines across West Africa and beyond.' },
]

const productPreviews = [
  {
    name: 'Aluminium Bales',
    description: 'Sourced, sorted and compressed aluminium waste ready for smelting and manufacturing.',
    tag: 'Most Requested',
    color: '#1B5E20',
  },
  {
    name: 'Ferrous Scrap Metal',
    description: 'Magnetic and non-magnetic ferrous metals from vehicles, appliances, and building materials.',
    tag: 'Industrial Grade',
    color: '#2E7D32',
  },
  {
    name: 'Non-Ferrous Metals',
    description: 'Copper, brass, and other non-ferrous metals for conversion or metal foundry purposes.',
    tag: 'Premium Quality',
    color: '#388E3C',
  },
  {
    name: 'Raw Material Supply',
    description: 'Direct supply of processed recycled metals to manufacturers nationally and globally.',
    tag: 'Bulk Available',
    color: '#43A047',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-clip relative bg-[#0A2E0F] industrial-bg min-h-screen flex items-center pt-28 pb-40">
        {/* Decorative grid lines */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,184,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,184,0,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />

        {/* Yellow accent bar left */}
        <div className="absolute left-0 top-1/4 w-1.5 h-40 bg-[#FFB800]" />

        <div className="container-max px-6 mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block badge-green bg-[#FFB800]/20 border-[#FFB800]/40 text-[#FFB800] mb-6 animate-fade-in">
              METAL RECYCLE INDUSTRY · WEST AFRICA, NIGERIA
            </span>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up"
              style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.02em' }}
            >
              TURNING METAL WASTE INTO{' '}
              <span className="text-[#FFB800]">GLOBAL VALUE</span>
            </h1>

            <p
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl"
              style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}
            >
              Mechelin Metals Nigeria — West Africa&apos;s foremost integrated metal recycling company. We source, sort, bale and distribute aluminium and ferrous metals to manufacturers nationwide and globally.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary flex items-center gap-2">
                EXPLORE PRODUCTS <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn-outline flex items-center gap-2">
                OUR STORY <ArrowRight size={16} />
              </Link>
            </div>

            {/* Inline trust badges */}
            <div className="flex flex-wrap gap-6 mt-12">
              {['Incorporated 2023', 'Private Ltd by Shares', 'ISO Process Standards'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-white/50 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  <CheckCircle2 size={14} className="text-[#FFB800]" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating metal icon decoration */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block opacity-10">
          <Recycle size={320} className="text-[#FFB800]" />
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="bg-[#FFB800] py-12 px-6">
        <div className="container-max grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <AnimateOnScroll key={s.label} delay={i * 100}>
              <div className="stat-number text-[#0A2E0F]">{s.number}{s.suffix}</div>
              <p className="text-[#0A2E0F]/70 text-sm font-semibold uppercase tracking-widest mt-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                {s.label}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">WHY MECHELIN METALS</span>
              <h2
                className="text-4xl font-bold text-[#0A2E0F] title-accent-center"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                THE INTEGRATED EDGE
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <AnimateOnScroll key={h.title} delay={i * 120}>
                <div className="card-hover p-7 border border-gray-100 rounded-sm bg-white shadow-sm group">
                  <div className="w-12 h-12 bg-[#E8F5E9] rounded-sm flex items-center justify-center mb-4 group-hover:bg-[#1B5E20] transition-colors">
                    <h.icon size={22} className="text-[#1B5E20] group-hover:text-white transition-colors" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0A2E0F] mb-2"
                    style={{ fontFamily: 'Oswald, sans-serif' }}
                  >
                    {h.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {h.text}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ── */}
      <section className="section-pad bg-[#0A2E0F] industrial-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#FFB800]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container-max grid md:grid-cols-2 gap-14 items-center">
          <AnimateOnScroll className="order-2 md:order-1">
            <div className="space-y-6">
              <span className="badge-green bg-[#FFB800]/20 border-[#FFB800]/40 text-[#FFB800] inline-block">
                ABOUT THE COMPANY
              </span>
              <h2
                className="text-4xl font-bold text-white title-accent"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                NIGERIA&apos;S FOREMOST INTEGRATED METAL RECYCLER
              </h2>
              <p className="text-white/60 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
                Mechelin Metals Nigeria PVT LTD is a private company that leverages captive resources and advanced capabilities to source, sort and bale aluminium waste, distributing it as raw material to manufacturers. We handle all types of metals — from vehicles, household appliances, and building materials to all kinds of ferrous metals for sale, scrapping, conversion, or foundry purposes.
              </p>
              <p className="text-white/60 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
                Formally incorporated in 2023, our team has been active in the industry for over a decade — building trust, infrastructure and global distribution networks that benefit both our clients and the environment.
              </p>
              <Link href="/about" className="btn-primary inline-flex items-center gap-2">
                READ FULL STORY <ArrowRight size={16} />
              </Link>
            </div>
          </AnimateOnScroll>

          {/* Visual card right */}
          <AnimateOnScroll className="order-1 md:order-2" delay={200}>
            <div className="relative">
              <div className="bg-[#1B5E20] p-8 rounded-sm">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FFB800] rounded-sm flex items-center justify-center">
                  <TrendingUp size={40} className="text-[#0A2E0F]" />
                </div>
                <h3 className="text-[#FFB800] text-5xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  10+
                </h3>
                <p className="text-white/60 text-sm mb-8" style={{ fontFamily: 'Barlow, sans-serif' }}>Years of Industry Experience</p>

                {[
                  'Aluminium sourcing & baling',
                  'Ferrous & non-ferrous metal processing',
                  'Bulk B2B supply to manufacturers',
                  'National & global distribution',
                  'Sustainable recycling practices',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 py-2 border-b border-white/10">
                    <CheckCircle2 size={14} className="text-[#FFB800] flex-shrink-0" />
                    <span className="text-white/70 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── PRODUCTS PREVIEW ── */}
      <section className="section-pad bg-[#F5F5F0]">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">WHAT WE OFFER</span>
              <h2
                className="text-4xl font-bold text-[#0A2E0F] title-accent-center"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                OUR CORE PRODUCTS
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {productPreviews.map((p, i) => (
              <AnimateOnScroll key={p.name} delay={i * 100}>
                <div className="card-hover bg-white rounded-sm shadow-sm overflow-hidden group">
                  <div
                    className="h-3"
                    style={{ background: p.color }}
                  />
                  <div className="p-6">
                    <span
                      className="text-xs font-bold tracking-widest uppercase mb-3 block"
                      style={{ color: p.color, fontFamily: 'Barlow, sans-serif' }}
                    >
                      {p.tag}
                    </span>
                    <h3
                      className="text-xl font-bold text-[#0A2E0F] mb-3"
                      style={{ fontFamily: 'Oswald, sans-serif' }}
                    >
                      {p.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                      {p.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll>
            <div className="text-center mt-10">
              <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                VIEW ALL PRODUCTS <ArrowRight size={16} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── VISION STRIP ── */}
      <section className="bg-[#FFB800] py-16 px-6">
        <div className="container-max grid md:grid-cols-2 gap-10">
          <AnimateOnScroll>
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-[#0A2E0F] rounded-sm flex items-center justify-center flex-shrink-0">
                <Zap size={22} className="text-[#FFB800]" />
              </div>
              <div>
                <h3
                  className="text-xl font-bold text-[#0A2E0F] mb-2"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  OUR VISION
                </h3>
                <p className="text-[#0A2E0F]/70 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  To become the leading provider of sustainable metals recycling solutions on the global stage — driving the circular economy through innovation, safety, and superior material recovery.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={150}>
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-[#0A2E0F] rounded-sm flex items-center justify-center flex-shrink-0">
                <Layers size={22} className="text-[#FFB800]" />
              </div>
              <div>
                <h3
                  className="text-xl font-bold text-[#0A2E0F] mb-2"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  OUR MISSION
                </h3>
                <p className="text-[#0A2E0F]/70 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  To revolutionize metal recycling by turning waste into high-quality raw materials through technological innovation and sustainable practices — benefiting industry and environment alike.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section-pad bg-white text-center">
        <AnimateOnScroll>
          <div className="container-max max-w-2xl mx-auto">
            <span className="badge-green mb-4 inline-block">GET IN TOUCH</span>
            <h2
              className="text-4xl font-bold text-[#0A2E0F] mb-4"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              LET&apos;S DISCUSS YOUR METAL NEEDS
            </h2>
            <p className="text-gray-500 mb-8" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Whether you&apos;re a manufacturer seeking reliable raw material supply, or a business with scrap metal to move — we&apos;re ready to work with you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary flex items-center gap-2">
                CONTACT US NOW <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-outline flex items-center gap-2">
                OUR SERVICES <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  )
}
