import { Link } from 'react-router-dom'
import { Home as HomeIcon, Facebook, Instagram, Twitter, Linkedin, MapPin, Mail, PhoneCall } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-stone-50/70">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass-400 text-brass-400">
              <HomeIcon size={16} />
            </span>
            <span className="font-display text-2xl text-stone-50">Estate<span className="text-brass-500">Haus</span></span>
          </div>
          <p className="text-sm leading-relaxed text-stone-50/50">
            Curated luxury homes and estates for discerning buyers. Since 2005, we've matched families with
            residences that feel like home from the first walkthrough.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 hover:bg-brass-500 hover:text-charcoal-950 transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xl text-stone-50 mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {['Home', 'Properties', 'Agents', 'About', 'Contact'].map((t) => (
              <li key={t}>
                <Link to={t === 'Home' ? '/' : `/${t.toLowerCase()}`} className="hover:text-brass-500 transition-colors">{t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl text-stone-50 mb-4">Property Types</h4>
          <ul className="space-y-3 text-sm">
            {['Luxury Villas', 'Penthouses', 'Waterfront Homes', 'Historic Estates', 'New Developments'].map((t) => (
              <li key={t} className="hover:text-brass-500 transition-colors cursor-default">{t}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl text-stone-50 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><MapPin size={16} className="text-brass-500 mt-0.5 shrink-0" /> 88 Wilshire Boulevard, Los Angeles</li>
            <li className="flex items-center gap-3"><PhoneCall size={16} className="text-brass-500 shrink-0" /> +1 (800) 555-9876</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-brass-500 shrink-0" /> hello@estatehaus.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-stone-50/40">
          © {new Date().getFullYear()} EstateHaus Realty. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
