'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

const enquiryTypes = [
  'Product Enquiry',
  'Bulk Purchase / Contract',
  'Scrap Metal Sale',
  'Export / Import Partnership',
  'General Information',
  'Other',
]

const products = [
  'Aluminium Bales',
  'Aluminium Scrap (Loose)',
  'Heavy Melting Steel (HMS)',
  'Vehicle Body Scrap',
  'Cast Iron Scrap',
  'Copper Scrap',
  'Brass Scrap',
  'Lead Scrap',
  'Bulk Raw Material Supply',
  'Multiple / Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    enquiryType: '',
    product: '',
    volume: '',
    message: '',
    channel: 'email',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  const inputCls =
    'w-full bg-[#F5F5F0] border border-gray-200 rounded-sm px-4 py-3 text-sm text-[#0A2E0F] focus:outline-none focus:border-[#1B5E20] focus:ring-1 focus:ring-[#1B5E20] transition-colors placeholder:text-gray-400'
  const labelCls =
    'block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5'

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
              REACH US
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              GET IN TOUCH
            </h1>
            <p className="text-white/60 max-w-xl text-lg" style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 300 }}>
              Ready to source recycled metals, sell your scrap, or explore a long-term supply partnership? Our team is here to help.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact cards */}
      <section className="bg-[#FFB800] py-10 px-6">
        <div className="container-max grid sm:grid-cols-3 gap-4">
          {[
            { icon: Mail, title: 'Email Us', value: 'mechelinmetalsnig@gmail.com', href: 'mailto:mechelinmetalsnig@gmail.com' },
            { icon: MessageSquare, title: 'WhatsApp', value: 'Message us on WhatsApp', href: '#' },
            { icon: MapPin, title: 'Visit Us', value: 'No. 23 Nathan Okafor St, Awada Obosi, Anambra', href: '#' },
          ].map(({ icon: Icon, title, value, href }) => (
            <a
              key={title}
              href={href}
              className="bg-[#0A2E0F] p-5 rounded-sm flex items-center gap-4 group hover:bg-[#1B5E20] transition-colors"
            >
              <div className="w-10 h-10 bg-[#FFB800] rounded-sm flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Icon size={18} className="text-[#0A2E0F]" />
              </div>
              <div>
                <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest" style={{ fontFamily: 'Barlow, sans-serif' }}>{title}</p>
                <p className="text-white/70 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{value}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Main form + info */}
      <section className="section-pad bg-white">
        <div className="container-max grid lg:grid-cols-3 gap-12">

          {/* Form */}
          <div className="lg:col-span-2">
            <AnimateOnScroll>
              <span className="badge-green mb-4 inline-block">SEND AN ENQUIRY</span>
              <h2 className="text-3xl font-bold text-[#0A2E0F] title-accent mb-8" style={{ fontFamily: 'Oswald, sans-serif' }}>
                ENQUIRY FORM
              </h2>
            </AnimateOnScroll>

            {submitted ? (
              <AnimateOnScroll>
                <div className="bg-[#E8F5E9] border border-[#1B5E20]/30 rounded-sm p-10 text-center">
                  <CheckCircle2 size={48} className="text-[#1B5E20] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#0A2E0F] mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    ENQUIRY RECEIVED!
                  </h3>
                  <p className="text-gray-600 mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    Thank you, <strong>{form.name}</strong>. Our team will respond to your enquiry within 1 business day via your preferred channel.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', phone: '', country: '', enquiryType: '', product: '', volume: '', message: '', channel: 'email' }) }}
                    className="btn-primary"
                  >
                    SUBMIT ANOTHER ENQUIRY
                  </button>
                </div>
              </AnimateOnScroll>
            ) : (
              <AnimateOnScroll delay={100}>
                <div className="space-y-5">
                  {/* Row 1 */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="John Adeyemi" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Company Name</label>
                      <input name="company" value={form.company} onChange={handleChange} placeholder="Your Company Ltd" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Email Address *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Phone / WhatsApp</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+234 800 000 0000" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Country</label>
                      <input name="country" value={form.country} onChange={handleChange} placeholder="Nigeria" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Enquiry Type</label>
                      <select name="enquiryType" value={form.enquiryType} onChange={handleChange} className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }}>
                        <option value="">Select enquiry type...</option>
                        {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Product of Interest</label>
                      <select name="product" value={form.product} onChange={handleChange} className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }}>
                        <option value="">Select product...</option>
                        {products.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Estimated Volume (Tonnes)</label>
                      <input name="volume" value={form.volume} onChange={handleChange} placeholder="e.g. 5 tonnes/month" className={inputCls} style={{ fontFamily: 'Barlow, sans-serif' }} />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Your Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your requirements — product specifications, delivery location, timeline, or any questions..."
                      className={`${inputCls} resize-none`}
                      style={{ fontFamily: 'Barlow, sans-serif' }}
                    />
                  </div>

                  {/* Preferred channel */}
                  <div>
                    <label className={labelCls} style={{ fontFamily: 'Barlow, sans-serif' }}>Preferred Response Channel</label>
                    <div className="flex gap-4">
                      {['email', 'whatsapp', 'call'].map((ch) => (
                        <label key={ch} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="channel"
                            value={ch}
                            checked={form.channel === ch}
                            onChange={handleChange}
                            className="accent-[#1B5E20]"
                          />
                          <span className="text-sm text-gray-600 capitalize" style={{ fontFamily: 'Barlow, sans-serif' }}>{ch}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={loading || !form.name || !form.email || !form.message}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'SENDING...' : 'SEND ENQUIRY'} <Send size={15} />
                  </button>
                </div>
              </AnimateOnScroll>
            )}
          </div>

          {/* Info panel */}
          <div className="space-y-6">
            <AnimateOnScroll delay={200}>
              <div className="bg-[#0A2E0F] p-7 rounded-sm">
                <h3 className="text-white text-xl font-bold mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  CONTACT DETAILS
                </h3>
                <div className="space-y-5">
                  {[
                    {
                      icon: MapPin,
                      label: 'Address',
                      value: 'No. 23 Nathan Okafor Street, Awada Obosi, Anambra State, Nigeria',
                    },
                    {
                      icon: Mail,
                      label: 'Email',
                      value: 'mechelinmetalsnig@gmail.com',
                    },
                    {
                      icon: Phone,
                      label: 'Phone / WhatsApp',
                      value: 'Available on request',
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex gap-3">
                      <Icon size={16} className="text-[#FFB800] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest mb-0.5" style={{ fontFamily: 'Barlow, sans-serif' }}>{label}</p>
                        <p className="text-white/60 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={300}>
              <div className="bg-[#F5F5F0] p-7 rounded-sm">
                <h3 className="text-[#0A2E0F] text-lg font-bold mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  BUSINESS HOURS
                </h3>
                {[
                  ['Monday – Friday', '8:00am – 6:00pm'],
                  ['Saturday', '8:00am – 2:00pm'],
                  ['Sunday', 'Closed'],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                    <span className="text-sm text-gray-500" style={{ fontFamily: 'Barlow, sans-serif' }}>{day}</span>
                    <span className="text-sm font-bold text-[#0A2E0F]" style={{ fontFamily: 'Barlow, sans-serif' }}>{time}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={400}>
              <div className="bg-[#FFB800] p-7 rounded-sm">
                <h3 className="text-[#0A2E0F] text-lg font-bold mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  QUICK LINKS
                </h3>
                {[
                  { href: '/products', label: 'Browse Our Products' },
                  { href: '/services', label: 'View Our Services' },
                  { href: '/about', label: 'About The Company' },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex items-center gap-2 text-sm text-[#0A2E0F] font-semibold py-2 border-b border-[#0A2E0F]/10 last:border-0 hover:gap-4 transition-all"
                    style={{ fontFamily: 'Barlow, sans-serif' }}
                  >
                    <ArrowRight size={13} /> {l.label}
                  </Link>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-[#F5F5F0] py-12 px-6">
        <div className="container-max">
          <AnimateOnScroll>
            <h3 className="text-2xl font-bold text-[#0A2E0F] mb-6 text-center" style={{ fontFamily: 'Oswald, sans-serif' }}>
              OUR LOCATION
            </h3>
            <div className="rounded-sm overflow-hidden border-2 border-[#1B5E20]/20 h-72 bg-[#E8F5E9] flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-[#1B5E20] mx-auto mb-3" />
                <p className="text-[#0A2E0F] font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  No. 23 Nathan Okafor Street
                </p>
                <p className="text-gray-500 text-sm" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Awada Obosi, Anambra State, Nigeria
                </p>
                <a
                  href="https://maps.google.com/?q=Awada+Obosi+Anambra+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 btn-primary text-sm"
                >
                  OPEN IN GOOGLE MAPS <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
