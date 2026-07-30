import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BedDouble, Bath, Ruler, MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { properties } from '../data.js'

const amenities = [
  'Private pool & spa', 'Smart home automation', 'Wine cellar', 'Home theater',
  'Landscaped gardens', '3-car garage', 'Chef\u2019s kitchen', 'Guest house',
]

export default function PropertyDetail() {
  const { id } = useParams()
  const property = properties.find((p) => p.id === id) || properties[0]

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-28">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-charcoal-900/60 hover:text-brass-600 transition-colors mb-8">
          <ArrowLeft size={15} /> Back to all properties
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="relative overflow-hidden rounded-3xl aspect-[16/9] shadow-glass">
            <img src={property.img} alt={property.title} className="h-full w-full object-cover" />
            <span className="absolute top-6 left-6 rounded-full bg-brass-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-950">
              {property.tag}
            </span>
          </div>
        </motion.div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-14">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl text-charcoal-900">{property.title}</h1>
                <p className="flex items-center gap-1.5 text-charcoal-900/55 mt-2"><MapPin size={15}/> {property.location}</p>
              </div>
              <p className="font-display text-3xl text-brass-600">{property.price}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-8 border-y border-charcoal-900/10 py-6">
              <span className="flex items-center gap-2 text-sm text-charcoal-900/70"><BedDouble size={18} className="text-brass-500"/> {property.beds} Bedrooms</span>
              <span className="flex items-center gap-2 text-sm text-charcoal-900/70"><Bath size={18} className="text-brass-500"/> {property.baths} Bathrooms</span>
              <span className="flex items-center gap-2 text-sm text-charcoal-900/70"><Ruler size={18} className="text-brass-500"/> {property.area}</span>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl text-charcoal-900 mb-4">Overview</h2>
              <p className="text-charcoal-900/65 leading-relaxed">
                This exceptional residence pairs timeless architecture with modern comfort. Expansive living spaces
                flow seamlessly into a professionally landscaped outdoor retreat, while premium finishes and
                thoughtful details are found throughout. Ideally located minutes from top schools, dining, and
                cultural landmarks.
              </p>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl text-charcoal-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-charcoal-900/70">
                    <CheckCircle2 size={16} className="text-brass-500" /> {a}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-3xl bg-stone-100/70 p-8 sticky top-28">
              <h3 className="font-display text-xl text-charcoal-900 mb-1">Interested in this home?</h3>
              <p className="text-sm text-charcoal-900/55 mb-6">Request a private viewing — an agent will respond within 24 hours.</p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <input required placeholder="Full name" className="input-field" />
                <input required type="email" placeholder="Email address" className="input-field" />
                <input required placeholder="Phone number" className="input-field" />
                <textarea rows={3} placeholder="Preferred viewing time" className="input-field resize-none" />
                <button type="submit" className="w-full rounded-full bg-charcoal-900 py-3.5 text-sm font-semibold text-stone-50 hover:bg-charcoal-800 transition-colors">
                  Request Viewing
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
