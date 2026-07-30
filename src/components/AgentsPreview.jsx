import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { agents } from '../data.js'

export default function AgentsPreview() {
  return (
    <section className="bg-stone-100/60 py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Our Team</p>
            <h2 className="section-heading">Meet the agents</h2>
            <div className="divider-line mt-6" />
          </div>
          <Link to="/agents" className="inline-flex items-center gap-2 text-charcoal-900 font-medium hover:text-brass-600 transition-colors">
            View all agents <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-card">
                <img src={a.img} alt={a.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
              </div>
              <p className="font-display text-lg text-charcoal-900 mt-4">{a.name}</p>
              <p className="text-sm text-brass-600">{a.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
