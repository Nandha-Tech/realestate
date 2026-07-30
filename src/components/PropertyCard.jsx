import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BedDouble, Bath, Ruler, ArrowUpRight } from 'lucide-react'

export default function PropertyCard({ p, i = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
      className="group"
    >
      <Link to={`/properties/${p.id}`}>
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3] shadow-card">
          <img src={p.img} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
          <span className="absolute top-4 left-4 rounded-full bg-brass-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-charcoal-950">
            {p.tag}
          </span>
          <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-stone-50 text-charcoal-900 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-xl text-charcoal-900">{p.title}</p>
            <p className="text-sm text-charcoal-900/55 mt-0.5">{p.location}</p>
          </div>
          <p className="font-display text-lg text-brass-600 whitespace-nowrap">{p.price}</p>
        </div>
        <div className="mt-3 flex items-center gap-5 text-xs text-charcoal-900/55">
          <span className="flex items-center gap-1.5"><BedDouble size={14}/> {p.beds} Beds</span>
          <span className="flex items-center gap-1.5"><Bath size={14}/> {p.baths} Baths</span>
          <span className="flex items-center gap-1.5"><Ruler size={14}/> {p.area}</span>
        </div>
      </Link>
    </motion.div>
  )
}
