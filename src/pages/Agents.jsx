import { motion } from 'framer-motion'
import { Mail, PhoneCall } from 'lucide-react'
import { agents } from '../data.js'

const extended = [
  ...agents,
  { name: 'Sofia Marchetti', role: 'Relocation Specialist', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80' },
  { name: 'Ethan Cole', role: 'New Developments', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Adaeze Nwosu', role: 'Luxury Rentals', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=80' },
  { name: 'Victor Hale', role: 'Commercial Estates', img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=500&q=80' },
]

export default function Agents() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-stone-100/60">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="eyebrow mb-4">Our Team</p>
          <h1 className="section-heading">Agents you can rely on</h1>
          <div className="divider-line mx-auto mt-6" />
          <p className="mt-6 max-w-xl mx-auto text-charcoal-900/60">
            Every EstateHaus agent brings deep local expertise and a track record of closing with confidence.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {extended.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-card">
                <img src={a.img} alt={a.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-50 text-charcoal-900"><Mail size={14}/></span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-50 text-charcoal-900"><PhoneCall size={14}/></span>
                </div>
              </div>
              <p className="font-display text-lg text-charcoal-900 mt-4">{a.name}</p>
              <p className="text-sm text-brass-600">{a.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
