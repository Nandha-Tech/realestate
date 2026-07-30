import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  { quote: 'EstateHaus found us a home we didn\u2019t even know we wanted. Their negotiation saved us six figures.', name: 'Daniel Whitfield', role: 'Buyer, Beverly Hills' },
  { quote: 'From first tour to closing, the entire process felt effortless. Our agent was sharp, honest, and always reachable.', name: 'Priya Chandran', role: 'Buyer, Malibu' },
  { quote: 'We sold our estate above asking within three weeks. The marketing and staging were simply on another level.', name: 'Robert Klein', role: 'Seller, Lake Tahoe' },
]

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-28">
      <div className="max-w-xl mx-auto text-center">
        <p className="eyebrow mb-4">Client Stories</p>
        <h2 className="section-heading">Trusted by discerning buyers</h2>
        <div className="divider-line mx-auto mt-6" />
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-2xl bg-white border border-charcoal-900/10 p-8 shadow-card"
          >
            <Quote className="text-brass-500" size={28} />
            <p className="mt-5 text-charcoal-900/75 leading-relaxed text-[15px]">{t.quote}</p>
            <div className="flex gap-1 mt-6 text-brass-500">
              {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} fill="currentColor" strokeWidth={0} />)}
            </div>
            <p className="font-display text-lg text-charcoal-900 mt-4">{t.name}</p>
            <p className="text-xs text-charcoal-900/50">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
