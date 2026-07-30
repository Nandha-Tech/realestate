import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CtaBand() {
  return (
    <section className="relative mx-6 lg:mx-auto max-w-7xl mb-28 overflow-hidden rounded-3xl">
      <img
        src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80"
        alt="Luxury home living room"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal-950/80" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative px-8 py-20 text-center max-w-2xl mx-auto"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-white text-balance">
          Your next address is waiting
        </h2>
        <p className="mt-4 text-white/70">
          Schedule a private viewing or speak with an agent about your search — no obligation, just expertise.
        </p>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass-500 px-7 py-3.5 text-sm font-semibold text-charcoal-950 hover:bg-brass-400 transition-colors">
          Schedule a Viewing <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  )
}
