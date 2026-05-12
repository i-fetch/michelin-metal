import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Globe,
  Layers,
  Package,
  Recycle,
  Settings,
  Truck,
  Zap,
} from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Mechelin Metals Nigeria offers metal sourcing, sorting, baling, bulk supply, export logistics, and B2B raw material distribution services.',
}

const services = [
  {
    icon: Recycle,
    title: 'Metal Sourcing & Collection',
    color: '#1B5E20',
    description:
      'We operate an extensive sourcing network across West Africa to collect and acquire scrap metal from auto wreckers, demolition sites, factories, and households.',
    features: [
      'On-site collection and pickup',
      'Bulk acquisition at competitive rates',
      'Sourcing from vehicles, appliances & construction',
      'Wide network across Anambra, Lagos, and South-East Nigeria',
      'Transparent pricing per metric tonne',
    ],
  },
  {
    icon: Settings,
    title: 'Sorting & Classification',
    color: '#2E7D32',
    description:
      'Our experienced team manually and mechanically sorts all metal waste by type, grade, and purity — ensuring clean, contamination-free batches for downstream processing.',
    features: [
      'Magnetic separation of ferrous metals',
      'Manual grading by experienced operators',
      'Separation of aluminium, copper, brass, lead',
      'Removal of non-metal contaminants',
      'Grade certificates available on request',
    ],
  },
  {
    icon: Package,
    title: 'Baling & Processing',
    color: '#388E3C',
    description:
      'Post-sorting, metals are cleaned, cut to specification, and compressed into high-density bales ready for smelting, casting, or direct export.',
    features: [
      'Hydraulic baling to customer specification',
      'Cut-to-size heavy scrap service',
      'Turnings and borings processing',
      'Wire-bound or loose bale options',
      'Standard and custom bale dimensions',
    ],
  },
  {
    icon: Truck,
    title: 'Logistics & Delivery',
    color: '#43A047',
    description:
      'We handle the full logistics chain from our Anambra facility to your site — whether you are a local manufacturer or an international importer.',
    features: [
      'Road freight across Nigeria',
      'Container stuffing for export',
      'FOB Lagos port delivery',
      'Ex-Works Anambra dispatch',
      'Real-time shipment coordination',
    ],
  },
  {
    icon: Globe,
    title: 'National & Global Distribution',
    color: '#1B5E20',
    description:
      'Mechelin Metals supplies high-performance recycled raw materials to manufacturers both domestically and internationally — with a strong focus on West African and Asian markets.',
    features: [
      'Domestic supply to Nigerian manufacturers',
      'Export to global buyers (Asia, Europe, Americas)',
      'Volume contracts and long-term supply agreements',
      'Port documentation support',
      'LC and wire transfer payment flexibility',
    ],
  },
  {
    icon: BarChart3,
    title: 'B2B Bulk Supply Contracts',
    color: '#2E7D32',
    description:
      'For manufacturers requiring consistent, high-volume supply of recycled raw materials, we offer structured contract arrangements with guaranteed volumes, quality, and timelines.',
    features: [
      'Monthly/quarterly supply contracts',
      'Dedicated account management',
      'Priority processing and dispatch',
      'Quality consistency guarantee',
      'Flexible volume adjustments',
    ],
  },
  {
    icon: ClipboardList,
    title: 'Scrap Metal Consultation',
    color: '#388E3C',
    description:
      'Not sure what to do with your industrial or post-consumer metal waste? Our team can assess, classify, and recommend the optimal recycling or sale route for your scrap.',
    features: [
      'Free initial consultation',
      'On-site scrap assessment',
      'Grade and value estimation',
      'Regulatory compliance guidance',
      'Environmental disposal certificates',
    ],
  },
  {
    icon: Layers,
    title: 'Custom Material Preparation',
    color: '#43A047',
    description:
      'We prepare metals to exact buyer specifications — whether for foundry feed, smelter charge, or export grade — ensuring your material arrives ready to use.',
    features: [
      'Custom sizing and shredding',
      'Alloy-specific sorting',
      'Low residual specification batches',
      'Export-ready containerisation',
      'Material data sheets on request',
    ],
  },
]

const industries = [
  { name: 'Aluminium Smelters', icon: Zap },
  { name: 'Steel Mills', icon: Settings },
  { name: 'Foundries', icon: Layers },
  { name: 'Export Traders', icon: Globe },
  { name: 'Manufacturing Plants', icon: Package },
  { name: 'Construction Industry', icon: BarChart3 },
]

export default function ServicesPage() {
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
              WHAT WE DO
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              OUR SERVICES
            </h1>
            <p className="text-white/60 max-w-xl text-lg" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
              End-to-end metal recycling solutions — from collection and sorting to baling, logistics and global bulk distribution.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-pad bg-[#F5F5F0]">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">FULL-SPECTRUM CAPABILITY</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                EVERYTHING METAL, END-TO-END
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-7">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={(i % 2) * 150}>
                <div className="card-hover bg-white rounded-sm shadow-sm overflow-hidden h-full">
                  <div className="h-1.5" style={{ background: s.color }} />
                  <div className="p-8">
                    <div className="flex items-start gap-5 mb-5">
                      <div
                        className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                        style={{ background: `${s.color}15` }}
                      >
                        <s.icon size={22} style={{ color: s.color }} />
                      </div>
                      <h3 className="text-xl font-bold text-[#0A2E0F] pt-1" style={{ fontFamily: 'Oswald, sans-serif' }}>
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                      {s.description}
                    </p>
                    <ul className="space-y-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600" style={{ fontFamily: 'Barlow, sans-serif' }}>
                          <CheckCircle2 size={13} style={{ color: s.color }} className="flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="section-pad bg-[#0A2E0F] industrial-bg">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="inline-block mb-3 text-xs font-bold tracking-widest uppercase px-3 py-1 border border-[#FFB800]/40 text-[#FFB800]">
                WHO WE SERVE
              </span>
              <h2 className="text-4xl font-bold text-white title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                INDUSTRIES WE SUPPLY
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((ind, i) => (
              <AnimateOnScroll key={ind.name} delay={i * 80}>
                <div className="bg-[#1B5E20]/50 border border-white/10 p-6 rounded-sm text-center group hover:bg-[#FFB800] hover:border-[#FFB800] transition-all">
                  <ind.icon size={28} className="text-[#FFB800] mx-auto mb-3 group-hover:text-[#0A2E0F] transition-colors" />
                  <p className="text-white/70 text-xs font-bold uppercase tracking-wide group-hover:text-[#0A2E0F] transition-colors" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {ind.name}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose our services */}
      <section className="section-pad bg-white">
        <div className="container-max grid md:grid-cols-2 gap-14 items-center">
          <AnimateOnScroll>
            <span className="badge-green mb-4 inline-block">THE MECHELIN DIFFERENCE</span>
            <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              WHY CLIENTS CHOOSE US
            </h2>
            <div className="space-y-5">
              {[
                ['Integrated Operations', 'We own the full process — from collection to delivery — cutting out middlemen and reducing your cost.'],
                ['Consistent Quality', 'Rigorous sorting and QC means you receive exactly what you ordered, every time.'],
                ['Reliable Volume', 'Our sourcing network ensures we can meet bulk orders consistently, month after month.'],
                ['Flexible Terms', 'We adapt to your procurement cycle — spot orders or long-term supply contracts welcome.'],
                ['Environmental Compliance', 'Our processes meet environmental standards, supporting your sustainability reporting.'],
              ].map(([title, desc]) => (
                <div key={title as string} className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-[#E8F5E9] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={15} className="text-[#1B5E20]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0A2E0F] mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>{title}</h4>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="bg-[#F5F5F0] p-8 rounded-sm">
              <h3 className="text-2xl font-bold text-[#0A2E0F] mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                OUR SERVICE COVERAGE
              </h3>
              {[
                { label: 'Sourcing Network', value: 'South-East & South-West Nigeria' },
                { label: 'Processing Facility', value: 'Awada Obosi, Anambra State' },
                { label: 'Domestic Delivery', value: 'All major Nigerian cities' },
                { label: 'Export Port', value: 'Apapa Port, Lagos' },
                { label: 'International Reach', value: 'West Africa, Asia, Europe' },
                { label: 'Operating Hours', value: 'Mon–Sat, 8:00am – 6:00pm' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-3 border-b border-gray-200 last:border-0">
                  <span className="text-sm text-gray-400 font-semibold uppercase tracking-wide" style={{ fontFamily: 'Barlow, sans-serif' }}>{label}</span>
                  <span className="text-sm text-[#0A2E0F] font-medium text-right" style={{ fontFamily: 'Barlow, sans-serif' }}>{value}</span>
                </div>
              ))}
              <Link href="/contact" className="mt-6 btn-primary w-full flex items-center justify-center gap-2">
                ENQUIRE ABOUT SERVICES <ArrowRight size={16} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFB800] py-16 px-6 text-center">
        <AnimateOnScroll>
          <div className="container-max max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-[#0A2E0F] mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              LET&apos;S DISCUSS YOUR REQUIREMENTS
            </h2>
            <p className="text-[#0A2E0F]/70 mb-8" style={{ fontFamily: 'Barlow, sans-serif' }}>
              Tell us what you need and we&apos;ll put together the right solution — from a one-off purchase to a long-term supply partnership.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0A2E0F] text-[#FFB800] font-bold px-8 py-3 hover:bg-[#1B5E20] transition-colors"
              style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.05em' }}
            >
              GET IN TOUCH <ArrowRight size={16} />
            </Link>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  )
}
