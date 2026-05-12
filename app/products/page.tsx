import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Package, Tag, Truck } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore our full range of recycled metal products: aluminium bales, ferrous scrap, non-ferrous metals, and bulk raw material supply for manufacturers.',
}

const categories = [
  { id: 'aluminium', label: 'Aluminium', color: '#1B5E20' },
  { id: 'ferrous', label: 'Ferrous Metals', color: '#2E7D32' },
  { id: 'non-ferrous', label: 'Non-Ferrous', color: '#388E3C' },
  { id: 'bulk', label: 'Bulk Supply', color: '#43A047' },
]

const products = [
  {
    id: 1,
    category: 'aluminium',
    name: 'Aluminium Bales',
    tag: 'Most Requested',
    description:
      'High-density baled aluminium waste, sourced, sorted, and compressed ready for smelting and manufacturing input.',
    specs: [
      'Grade: Industrial / Mixed Alloy',
      'Form: Compressed Bales',
      'Purity: 95–99% post-sorting',
      'Packaging: Wire-bound bales',
      'MOQ: 1 Tonne',
    ],
    applications: ['Aluminium smelters', 'Rolling mills', 'Foundries'],
  },
  {
    id: 2,
    category: 'aluminium',
    name: 'Aluminium Scrap (Loose)',
    tag: 'Available',
    description:
      'Loose sorted aluminium scrap from household appliances, vehicle components and building materials — ready for immediate processing.',
    specs: [
      'Source: Mixed post-consumer',
      'Form: Loose / Uncompressed',
      'Cleaning: Pre-sorted, cleaned',
      'Grade: Extrusion / Cast Mix',
      'MOQ: 500 kg',
    ],
    applications: ['Die casting', 'Secondary smelters', 'Export'],
  },
  {
    id: 3,
    category: 'ferrous',
    name: 'Heavy Melting Steel (HMS)',
    tag: 'Industrial Grade',
    description:
      'Heavy gauge steel scrap from demolition, machinery, and structural sources. High iron content, minimal contamination.',
    specs: [
      'Grade: HMS 1 & HMS 2',
      'Thickness: ≥ 6mm',
      'Max Size: 1500 x 500mm',
      'Iron Content: 90%+',
      'MOQ: 5 Tonnes',
    ],
    applications: ['Electric arc furnaces', 'Steel mills', 'Re-rollers'],
  },
  {
    id: 4,
    category: 'ferrous',
    name: 'Vehicle Body Scrap',
    tag: 'High Volume',
    description:
      'Ferrous scrap derived from end-of-life vehicles — shredded, processed, and de-contaminated for direct furnace feed.',
    specs: [
      'Source: End-of-life vehicles',
      'Form: Shredded / Cut pieces',
      'Residual: < 2% non-metal',
      'Magnetic separation: Yes',
      'MOQ: 2 Tonnes',
    ],
    applications: ['Steel production', 'Scrap dealers', 'Foundries'],
  },
  {
    id: 5,
    category: 'ferrous',
    name: 'Cast Iron Scrap',
    tag: 'Foundry Grade',
    description:
      'High-carbon cast iron scrap from industrial machinery and household appliances, suitable for grey iron foundry use.',
    specs: [
      'Carbon Content: 2–4%',
      'Form: Chunky / Turnings',
      'Grade: Foundry / No.2 Cast',
      'Cleanliness: Oil-free batches available',
      'MOQ: 1 Tonne',
    ],
    applications: ['Grey iron foundries', 'Ingot production', 'Pipe casting'],
  },
  {
    id: 6,
    category: 'non-ferrous',
    name: 'Copper Scrap',
    tag: 'Premium Quality',
    description:
      'Clean and mixed copper scrap sourced from electrical wire, plumbing fittings and industrial equipment.',
    specs: [
      'Grade: Bare Bright / #1 / #2',
      'Form: Wire, tubing, bus bar',
      'Purity: Up to 99.9% (Bare Bright)',
      'Origin: Industrial / Post-consumer',
      'MOQ: 200 kg',
    ],
    applications: ['Wire drawing', 'Brass / Bronze alloy', 'Re-melting'],
  },
  {
    id: 7,
    category: 'non-ferrous',
    name: 'Brass Scrap',
    tag: 'Available',
    description:
      'Mixed and clean brass scrap from plumbing fittings, shell casings, valves and industrial components.',
    specs: [
      'Grade: Yellow Brass / Red Brass',
      'Zinc Content: 10–40%',
      'Form: Mixed / Sorted',
      'MOQ: 200 kg',
    ],
    applications: ['Brass ingot production', 'Foundries', 'Export'],
  },
  {
    id: 8,
    category: 'non-ferrous',
    name: 'Lead Scrap',
    tag: 'Industrial',
    description:
      'Recovered lead scrap from batteries, cable sheathing, and industrial applications, properly handled and classified.',
    specs: [
      'Source: Battery / Cable / Soft Lead',
      'Form: Whole / Cut pieces',
      'Purity: 95%+',
      'Hazmat handling: Compliant',
      'MOQ: 500 kg',
    ],
    applications: ['Battery recycling', 'Lead ingot casting', 'Radiation shielding'],
  },
  {
    id: 9,
    category: 'bulk',
    name: 'Bulk Raw Material Supply',
    tag: 'Bulk Available',
    description:
      'Direct bulk supply of processed and graded recycled metals to manufacturers, exporters, and industrial buyers — nationally and globally.',
    specs: [
      'Volume: Custom per contract',
      'Packaging: Loose / Baled / Containerised',
      'Lead Time: 5–14 working days',
      'Delivery: FOB Lagos / Ex-Works Anambra',
      'Payment: Bank transfer / LC',
    ],
    applications: ['Manufacturing plants', 'Export traders', 'Industrial distributors'],
  },
]

const processSteps = [
  { step: '01', title: 'Sourcing', desc: 'We collect metal waste from a wide network of suppliers including auto wreckers, demolition sites, and households.' },
  { step: '02', title: 'Sorting', desc: 'Metals are manually and magnetically separated by type, grade, and purity level.' },
  { step: '03', title: 'Processing', desc: 'Material is cleaned, cut to specification, compressed into bales or prepared in the required form.' },
  { step: '04', title: 'Quality Check', desc: 'Each batch is verified against grade specifications before packaging.' },
  { step: '05', title: 'Packaging', desc: 'Products are packaged appropriately — baled, drummed, or containerised per buyer requirements.' },
  { step: '06', title: 'Distribution', desc: 'Delivered nationally via road or internationally via containerised sea freight.' },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-clip-sm bg-[#0A2E0F] industrial-bg pt-36 pb-36 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,184,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,184,0,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
        <div className="container-max relative z-10">
          <AnimateOnScroll>
            <span className="badge-green bg-[#FFB800]/20 border-[#FFB800]/40 text-[#FFB800] mb-4 inline-block">
              OUR CATALOGUE
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              PRODUCTS & MATERIALS
            </h1>
            <p className="text-white/60 max-w-xl text-lg" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
              From aluminium bales to ferrous scrap and non-ferrous metals — explore our full range of processed recycled materials available for bulk supply.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Category tabs display */}
      <section className="bg-[#FFB800] py-5 px-6">
        <div className="container-max flex flex-wrap gap-4 justify-center">
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="text-[#0A2E0F] font-bold text-sm uppercase tracking-widest px-4 py-2 bg-[#0A2E0F]/10 hover:bg-[#0A2E0F] hover:text-[#FFB800] transition-colors rounded-sm"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              {c.label}
            </a>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-pad bg-[#F5F5F0]">
        <div className="container-max">
          {categories.map((cat) => {
            const catProducts = products.filter((p) => p.category === cat.id)
            return (
              <div key={cat.id} id={cat.id} className="mb-20 scroll-mt-28">
                <AnimateOnScroll>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-1.5 h-10" style={{ background: cat.color }} />
                    <h2 className="text-3xl font-bold text-[#0A2E0F]" style={{ fontFamily: 'Oswald, sans-serif' }}>
                      {cat.label.toUpperCase()}
                    </h2>
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-sm text-gray-400 font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
                      {catProducts.length} product{catProducts.length > 1 ? 's' : ''}
                    </span>
                  </div>
                </AnimateOnScroll>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {catProducts.map((p, i) => (
                    <AnimateOnScroll key={p.id} delay={i * 100}>
                      <div className="card-hover bg-white rounded-sm shadow-sm overflow-hidden h-full flex flex-col">
                        {/* Color band */}
                        <div className="h-2" style={{ background: cat.color }} />
                        <div className="p-7 flex flex-col flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: `${cat.color}15` }}>
                              <Package size={18} style={{ color: cat.color }} />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-sm" style={{ color: cat.color, background: `${cat.color}15`, fontFamily: 'Barlow, sans-serif' }}>
                              {p.tag}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-[#0A2E0F] mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
                            {p.name}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed mb-5" style={{ fontFamily: 'Barlow, sans-serif' }}>
                            {p.description}
                          </p>

                          {/* Specs */}
                          <div className="mb-5 flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <Tag size={13} className="text-gray-400" />
                              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>Specifications</span>
                            </div>
                            <ul className="space-y-1.5">
                              {p.specs.map((s) => (
                                <li key={s} className="flex items-center gap-2 text-xs text-gray-600" style={{ fontFamily: 'Barlow, sans-serif' }}>
                                  <CheckCircle2 size={11} style={{ color: cat.color }} className="flex-shrink-0" />
                                  {s}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Applications */}
                          <div className="mb-5">
                            <div className="flex items-center gap-2 mb-2">
                              <Truck size={13} className="text-gray-400" />
                              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>Applications</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {p.applications.map((a) => (
                                <span key={a} className="text-xs px-2 py-0.5 rounded-sm bg-gray-100 text-gray-600" style={{ fontFamily: 'Barlow, sans-serif' }}>
                                  {a}
                                </span>
                              ))}
                            </div>
                          </div>

                          <Link
                            href="/contact"
                            className="mt-auto btn-primary flex items-center justify-center gap-2 text-sm w-full"
                          >
                            ENQUIRE NOW <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </AnimateOnScroll>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-[#0A2E0F] industrial-bg">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="inline-block mb-3 text-xs font-bold tracking-widest uppercase px-3 py-1 border border-[#FFB800]/40 text-[#FFB800]">
                HOW WE DO IT
              </span>
              <h2 className="text-4xl font-bold text-white title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                OUR PROCESSING FLOW
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((s, i) => (
              <AnimateOnScroll key={s.step} delay={i * 100}>
                <div className="bg-[#1B5E20]/50 border border-white/10 p-7 rounded-sm group hover:border-[#FFB800]/40 transition-colors">
                  <div className="text-[#FFB800]/30 text-6xl font-bold mb-3 leading-none" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    {s.step}
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    {s.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {s.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-[#FFB800] text-center">
        <AnimateOnScroll>
          <div className="container-max max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-[#0A2E0F] mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              NEED A CUSTOM QUOTE?
            </h2>
            <p className="text-[#0A2E0F]/70 mb-8" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Our sales team is ready to discuss volume pricing, specifications, and delivery for any product in our catalogue.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#0A2E0F] text-[#FFB800] font-bold px-8 py-3 hover:bg-[#1B5E20] transition-colors" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.05em' }}>
              REQUEST A QUOTE <ArrowRight size={16} />
            </Link>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  )
}
