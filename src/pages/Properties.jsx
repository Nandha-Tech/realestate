import { useMemo, useState } from 'react'
import { properties } from '../data.js'
import PropertyCard from '../components/PropertyCard.jsx'
import { SlidersHorizontal } from 'lucide-react'

const types = ['All', 'Featured', 'New', 'Exclusive']

export default function Properties() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesType = filter === 'All' || p.tag === filter
      const matchesQuery =
        query.trim() === '' ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase())
      return matchesType && matchesQuery
    })
  }, [filter, query])

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-stone-100/60">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="eyebrow mb-4">Our Portfolio</p>
          <h1 className="section-heading">All Properties</h1>
          <div className="divider-line mx-auto mt-6" />
          <p className="mt-6 max-w-xl mx-auto text-charcoal-900/60">
            Explore our full collection of curated luxury homes, villas, and estates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={16} className="text-charcoal-900/50 mr-1" />
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide uppercase transition-colors ${
                  filter === t ? 'bg-charcoal-900 text-stone-50' : 'bg-stone-100 text-charcoal-900/60 hover:bg-stone-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or location..."
            className="input-field max-w-xs"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-charcoal-900/50 py-20">No properties match your search.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filtered.map((p, i) => <PropertyCard key={p.id} p={p} i={i} />)}
          </div>
        )}
      </section>
    </>
  )
}
