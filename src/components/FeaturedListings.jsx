import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { properties } from '../data.js'
import PropertyCard from './PropertyCard.jsx'

export default function FeaturedListings() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">Curated Selection</p>
          <h2 className="section-heading">Featured properties</h2>
          <div className="divider-line mt-6" />
        </div>
        <Link to="/properties" className="inline-flex items-center gap-2 text-charcoal-900 font-medium hover:text-brass-600 transition-colors">
          View all listings <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {properties.slice(0, 6).map((p, i) => <PropertyCard key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}
