import { motion } from 'framer-motion'

const stats = [
  { value: '19+', label: 'Years in Business' },
  { value: '1,200+', label: 'Properties Sold' },
  { value: '$2.8B', label: 'Transaction Volume' },
  { value: '98%', label: 'Client Satisfaction' },
]

export default function Stats() {
  return (
    <section className="bg-charcoal-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain" />
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10 relative">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center md:text-left"
          >
            <p className="font-display text-4xl md:text-5xl text-brass-400">{s.value}</p>
            <p className="text-stone-50/55 text-sm mt-2 tracking-wide">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
