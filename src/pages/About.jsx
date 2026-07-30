import { motion } from 'framer-motion'
import { Award, Building2, Users2, Sparkles } from 'lucide-react'
import Stats from '../components/Stats.jsx'
import CtaBand from '../components/CtaBand.jsx'

const values = [
  { icon: Award, title: 'Trusted Expertise', desc: 'Two decades of navigating the luxury market with precision.' },
  { icon: Building2, title: 'Curated Portfolio', desc: 'Only the most exceptional properties earn a place in our listings.' },
  { icon: Users2, title: 'Client-First', desc: 'Every transaction is guided by what truly serves the buyer or seller.' },
  { icon: Sparkles, title: 'Refined Experience', desc: 'From first tour to final signature, every detail is considered.' },
]

export default function About() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=80')` }}
          />
          <div className="absolute inset-0 bg-charcoal-950/75" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="eyebrow text-brass-200 mb-4">About EstateHaus</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white text-balance">
            Real estate, refined
          </h1>
          <p className="mt-6 text-white/70 max-w-2xl mx-auto leading-relaxed">
            Since 2005, EstateHaus has represented buyers and sellers of exceptional homes across the country —
            combining local market mastery with a level of service befitting each address we represent.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <img
            src="https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1000&q=80"
            alt="Agents meeting with clients"
            className="rounded-3xl shadow-glass w-full object-cover aspect-[4/3]"
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="eyebrow mb-4">Our Story</p>
          <h2 className="section-heading">Built on relationships, not transactions</h2>
          <div className="divider-line mt-6" />
          <p className="mt-6 text-charcoal-900/65 leading-relaxed">
            EstateHaus began with a simple conviction: luxury real estate should feel personal, not transactional.
            What started as a boutique agency has grown into a nationally recognized firm — without losing the
            attentiveness that earned our first clients' trust.
          </p>
          <p className="mt-4 text-charcoal-900/65 leading-relaxed">
            Today, our agents represent estates, penthouses, and waterfront homes across the country, guided by
            the same principle that founded us: understand the client, then find the home that fits their life.
          </p>
        </motion.div>
      </section>

      <section className="bg-stone-100/60 py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-xl mx-auto text-center">
            <p className="eyebrow mb-4">What Guides Us</p>
            <h2 className="section-heading">Our core values</h2>
            <div className="divider-line mx-auto mt-6" />
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl bg-white p-8 shadow-card text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-charcoal-900 text-brass-400">
                  <v.icon size={22} />
                </span>
                <p className="font-display text-lg text-charcoal-900 mt-5">{v.title}</p>
                <p className="text-sm text-charcoal-900/55 mt-2 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <div className="pt-16 md:pt-28">
        <CtaBand />
      </div>
    </>
  )
}
