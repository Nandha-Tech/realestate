import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, MapPin, Home as HomeIcon, DollarSign, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex flex-col justify-end">
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 via-charcoal-950/10 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pt-32 pb-24 md:pt-40 md:pb-44">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="eyebrow text-brass-200 mb-5">
          EstateHaus — Luxury Realty Since 2005
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-white max-w-3xl text-balance leading-[1.02]"
        >
          Find a home that feels inevitable
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-xl text-white/75 text-lg leading-relaxed"
        >
          A curated portfolio of luxury villas, penthouses, and estates — handpicked for buyers who know
          exactly what they're looking for.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-brass-500 px-7 py-3.5 text-sm font-semibold text-charcoal-950 hover:bg-brass-400 transition-colors">
            Browse Listings <ArrowRight size={16} />
          </Link>
          <Link to="/agents" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors">
            Meet Our Agents
          </Link>
        </motion.div>
      </div>

      {/* Signature floating glass search bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-20 mx-auto max-w-6xl w-full px-6 -mb-6 md:-mb-9"
      >
        <form onSubmit={(e) => e.preventDefault()} className="glass-card rounded-2xl shadow-glass px-6 py-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <label className="block">
            <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50 flex items-center gap-1.5"><MapPin size={13}/> Location</span>
            <input placeholder="City, neighborhood..." className="input-field mt-2 bg-transparent" />
          </label>
          <label className="block">
            <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50 flex items-center gap-1.5"><HomeIcon size={13}/> Property Type</span>
            <select className="input-field mt-2 bg-transparent">
              <option>Villa</option>
              <option>Penthouse</option>
              <option>Estate</option>
              <option>Waterfront Home</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50 flex items-center gap-1.5"><DollarSign size={13}/> Max Budget</span>
            <select className="input-field mt-2 bg-transparent">
              <option>$2M – $3M</option>
              <option>$3M – $5M</option>
              <option>$5M – $8M</option>
              <option>$8M+</option>
            </select>
          </label>
          <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-charcoal-900 px-6 py-3 text-sm font-semibold text-stone-50 hover:bg-charcoal-800 transition-colors h-[46px]">
            <Search size={16} /> Search
          </button>
        </form>
      </motion.div>
    </section>
  )
}
