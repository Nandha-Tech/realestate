import { motion } from 'framer-motion'
import { ShieldCheck, Handshake, TrendingUp, KeyRound } from 'lucide-react'

const points = [
  { icon: ShieldCheck, title: 'Verified Listings', desc: 'Every property is personally inspected and vetted by our team before listing.' },
  { icon: Handshake, title: 'White-Glove Service', desc: 'Dedicated agents guide you from first viewing to closing day.' },
  { icon: TrendingUp, title: 'Market Insight', desc: 'Data-driven pricing and negotiation backed by two decades of local expertise.' },
  { icon: KeyRound, title: 'Seamless Closing', desc: 'In-house legal and escrow coordination for a stress-free transaction.' },
]

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
          alt="Luxury home interior"
          className="rounded-3xl shadow-glass w-full object-cover aspect-[4/3]"
        />
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="eyebrow mb-4">Why EstateHaus</p>
        <h2 className="section-heading">Buying a home should feel this good</h2>
        <div className="divider-line mt-6" />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {points.map((pt) => (
            <div key={pt.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-charcoal-900 text-brass-400">
                <pt.icon size={18} />
              </span>
              <div>
                <p className="font-medium text-charcoal-900">{pt.title}</p>
                <p className="text-sm text-charcoal-900/55 mt-1 leading-relaxed">{pt.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
