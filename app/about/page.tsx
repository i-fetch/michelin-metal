import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Leaf,
  Recycle,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Learn about Mechelin Metals Nigeria — West Africa's foremost integrated metal recycling company incorporated in 2023 with over a decade of industry experience.",
}

const milestones = [
  { year: '2013', title: 'Industry Entry', desc: 'Team began active operations in the metal recycling sector across West Africa.' },
  { year: '2018', title: 'Regional Expansion', desc: 'Expanded sourcing network and established key partnerships with manufacturers across Nigeria.' },
  { year: '2022', title: 'Global Reach', desc: 'Launched international distribution channels for recycled raw materials to global buyers.' },
  { year: '2023', title: 'Formal Incorporation', desc: 'Officially incorporated as MECHELIN METALS NIGERIA PVT LTD — Private Company Limited by Shares.' },
  { year: '2024', title: 'Scaling Operations', desc: 'Increased processing capacity and expanded the product catalogue to serve broader industrial demand.' },
  { year: '2026', title: 'Digital Presence', desc: 'Launched B2B Corporate website to streamline procurement and partnership enquiries worldwide.' },
]

const values = [
  { icon: Leaf, title: 'Sustainability', desc: 'We are committed to reducing environmental impact by maximising the recovery of reusable metals from waste streams.' },
  { icon: ShieldCheck, title: 'Integrity', desc: 'Every transaction is built on transparency, fair pricing, and honest communication with our partners.' },
  { icon: Zap, title: 'Innovation', desc: 'We continuously adopt advanced sorting, baling, and logistics technology to improve efficiency and quality.' },
  { icon: Users, title: 'Partnership', desc: 'We build long-term relationships with manufacturers, suppliers, and distributors built on mutual trust and growth.' },
  { icon: Globe, title: 'Global Thinking', desc: 'While rooted in Nigeria, our vision extends to global markets — connecting West African resources with worldwide demand.' },
  { icon: Target, title: 'Precision', desc: 'Every batch is carefully sorted and processed to exact specifications, ensuring manufacturers receive consistent, quality material.' },
]

const team = [
  { role: 'General Management', desc: 'Overseeing strategic direction, business development, and operational excellence across all facilities.' },
  { role: 'Operations & Logistics', desc: 'Managing the full supply chain — from sourcing metal waste to processing, baling, and final distribution.' },
  { role: 'Quality Control', desc: 'Ensuring every product batch meets rigorous specifications before leaving our facility.' },
  { role: 'Sales & Partnerships', desc: 'Building and managing relationships with manufacturers, exporters, and industrial clients regionally and globally.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-clip-sm bg-[#0A2E0F] industrial-bg pt-36 pb-36 px-6 relative">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,184,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,184,0,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
        <div className="container-max relative z-10">
          <AnimateOnScroll>
            <span className="badge-green bg-[#FFB800]/20 border-[#FFB800]/40 text-[#FFB800] mb-4 inline-block">
              WHO WE ARE
            </span>
            <h1
              className="text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              ABOUT MECHELIN METALS
            </h1>
            <p className="text-white/60 max-w-xl text-lg" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
              A decade of expertise, formalised in 2023. Nigeria&apos;s premier integrated metal recycling company driving circular economy for West Africa and the world.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-pad bg-white">
        <div className="container-max grid md:grid-cols-2 gap-14 items-center">
          <AnimateOnScroll>
            <div>
              <span className="badge-green mb-4 inline-block">OUR STORY</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                MORE THAN A DECADE IN THE MAKING
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Mechelin Metals Nigeria PVT LTD is Nigeria&apos;s foremost integrated metal recycling company. Though formally incorporated in 2023, our team has been active in the metal recycling industry for over a decade — building deep expertise, infrastructure, and trust across West Africa.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Barlow, sans-serif' }}>
                We leverage captive resources and advanced capabilities for the sourcing, sorting, and baling of aluminium waste and distributing same as raw materials to manufacturers. We also deal with all types of metals from vehicles, household appliances, building materials, and all kinds of ferrous metals — both magnetic and non-magnetic — for sale, scraping, conversion, or metal foundry purposes.
              </p>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Our national and global distribution of high-performance recycled raw materials is driven by a genuine concern for benefiting the environment and creating sustainable industrial supply chains.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, value: '10+', label: 'Years in Industry', bg: 'bg-[#0A2E0F]', accent: 'text-[#FFB800]' },
                { icon: Globe, value: '2+', label: 'Continents Reached', bg: 'bg-[#FFB800]', accent: 'text-[#0A2E0F]' },
                { icon: Recycle, value: '100K+', label: 'Tonnes Recycled', bg: 'bg-[#1B5E20]', accent: 'text-[#FFB800]' },
                { icon: Users, value: '50+', label: 'B2B Clients', bg: 'bg-[#2E7D32]', accent: 'text-white' },
              ].map(({ icon: Icon, value, label, bg, accent }) => (
                <div key={label} className={`${bg} p-6 rounded-sm text-center`}>
                  <Icon size={28} className={`${accent} mx-auto mb-3`} />
                  <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>{value}</div>
                  <p className="text-white/60 text-xs uppercase tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>{label}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad bg-[#F5F5F0]">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">WHAT DRIVES US</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                VISION & MISSION
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimateOnScroll>
              <div className="bg-[#0A2E0F] p-10 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB800]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="w-12 h-12 bg-[#FFB800] rounded-sm flex items-center justify-center mb-6">
                  <Target size={22} className="text-[#0A2E0F]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  OUR VISION
                </h3>
                <p className="text-white/60 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
                  To become the leading provider of sustainable metals recycling solutions on the global stage, driving the circular economy through innovation, safety, and superior material recovery.
                </p>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 text-[#FFB800] text-sm font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    <Globe size={14} /> Global Leadership in Metal Recycling
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={150}>
              <div className="bg-[#FFB800] p-10 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0A2E0F]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="w-12 h-12 bg-[#0A2E0F] rounded-sm flex items-center justify-center mb-6">
                  <Zap size={22} className="text-[#FFB800]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A2E0F] mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  OUR MISSION
                </h3>
                <p className="text-[#0A2E0F]/70 leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
                  To revolutionize metal recycling by turning waste into high-quality raw materials through technological innovation and sustainable practices — with a deep concern for benefiting the environment.
                </p>
                <div className="mt-6 pt-6 border-t border-[#0A2E0F]/20">
                  <div className="flex items-center gap-2 text-[#0A2E0F] text-sm font-semibold" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    <Leaf size={14} /> Waste Into Value, Every Day
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">WHAT WE STAND FOR</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                OUR CORE VALUES
              </h2>
            </div>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 100}>
                <div className="card-hover p-7 border border-gray-100 rounded-sm bg-white shadow-sm group">
                  <div className="w-11 h-11 bg-[#E8F5E9] rounded-sm flex items-center justify-center mb-4 group-hover:bg-[#1B5E20] transition-colors">
                    <v.icon size={20} className="text-[#1B5E20] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A2E0F] mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    {v.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {v.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-[#0A2E0F] industrial-bg">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="inline-block mb-3 text-xs font-bold tracking-widest uppercase px-3 py-1 border border-[#FFB800]/40 text-[#FFB800]">
                OUR JOURNEY
              </span>
              <h2 className="text-4xl font-bold text-white title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                COMPANY MILESTONES
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#FFB800]/20 hidden md:block" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <AnimateOnScroll key={m.year} delay={i * 100}>
                  <div className={`flex flex-col md:flex-row gap-6 items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-[#1B5E20] p-6 rounded-sm inline-block max-w-sm">
                        <h3 className="text-[#FFB800] text-xl font-bold mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>
                          {m.title}
                        </h3>
                        <p className="text-white/60 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{m.desc}</p>
                      </div>
                    </div>
                    <div className="w-14 h-14 bg-[#FFB800] rounded-sm flex items-center justify-center flex-shrink-0 z-10">
                      <span className="text-[#0A2E0F] font-bold text-sm" style={{ fontFamily: 'Oswald, sans-serif' }}>{m.year}</span>
                    </div>
                    <div className="flex-1" />
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Structure */}
      <section className="section-pad bg-[#F5F5F0]">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="badge-green mb-3 inline-block">THE PEOPLE</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
                OUR TEAM STRUCTURE
              </h2>
            </div>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <AnimateOnScroll key={t.role} delay={i * 100}>
                <div className="card-hover bg-white p-6 rounded-sm shadow-sm border-t-4 border-[#1B5E20]">
                  <div className="w-10 h-10 bg-[#E8F5E9] rounded-full flex items-center justify-center mb-4">
                    <Users size={18} className="text-[#1B5E20]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A2E0F] mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    {t.role}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    {t.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <AnimateOnScroll>
              <span className="badge-green mb-4 inline-block">COMPANY DETAILS</span>
              <h2 className="text-4xl font-bold text-[#0A2E0F] title-accent mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                REGISTRATION & OPERATIONS
              </h2>
              {[
                ['Company Name', 'Mechelin Metals Nigeria PVT LTD'],
                ['Business Type', 'Private Company Limited by Shares'],
                ['Industry', 'Metal Recycle Industry'],
                ['Year Incorporated', '2023'],
                ['Country of Operation', 'West Africa, Nigeria'],
                ['Headquarters', 'No. 23 Nathan Okafor Street, Awada Obosi, Anambra State, Nigeria'],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-4 py-3 border-b border-gray-100">
                  <CheckCircle2 size={16} className="text-[#FFB800] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-widest block" style={{ fontFamily: 'Barlow, sans-serif' }}>{label}</span>
                    <span className="text-[#0A2E0F] font-medium text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{value}</span>
                  </div>
                </div>
              ))}
            </AnimateOnScroll>
            <AnimateOnScroll delay={200}>
              <div className="bg-[#0A2E0F] p-10 rounded-sm text-center">
                <Recycle size={64} className="text-[#FFB800] mx-auto mb-6" />
                <h3 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  READY TO WORK WITH US?
                </h3>
                <p className="text-white/60 mb-6 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Whether you need bulk recycled metals or have scrap to sell, our team is standing by.
                </p>
                <Link href="/contact" className="btn-primary flex items-center gap-2 justify-center">
                  CONTACT OUR TEAM <ArrowRight size={16} />
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}
