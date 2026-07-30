import { motion } from 'framer-motion'
import { MapPin, PhoneCall, Mail, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-stone-100/60">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="eyebrow mb-4">Get in Touch</p>
          <h1 className="section-heading">Let's find your home</h1>
          <div className="divider-line mx-auto mt-6" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/3]">
            <iframe
              title="Office location map"
              className="h-full w-full border-0"
              loading="lazy"
              src="https://www.google.com/maps?q=Los+Angeles&output=embed"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InfoRow icon={MapPin} title="Office" text="88 Wilshire Boulevard, Los Angeles" />
            <InfoRow icon={PhoneCall} title="Phone" text="+1 (800) 555-9876" />
            <InfoRow icon={Mail} title="Email" text="hello@estatehaus.com" />
            <InfoRow icon={Clock} title="Hours" text="Mon–Sat, 9 AM – 7 PM" />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-white shadow-card p-8 sm:p-10 space-y-6 h-fit"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50">Name</span>
              <input required className="input-field mt-2" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50">Email</span>
              <input required type="email" className="input-field mt-2" placeholder="you@email.com" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50">I'm interested in</span>
            <select className="input-field mt-2">
              <option>Buying a home</option>
              <option>Selling a home</option>
              <option>Renting</option>
              <option>Investment property</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-medium tracking-wide uppercase text-charcoal-900/50">Message</span>
            <textarea required rows={5} className="input-field mt-2 resize-none" placeholder="Tell us what you're looking for..." />
          </label>
          <button type="submit" className="w-full rounded-full bg-charcoal-900 py-4 text-sm font-semibold text-stone-50 hover:bg-charcoal-800 transition-colors">
            Send Message
          </button>
        </motion.form>
      </section>
    </>
  )
}

function InfoRow({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-charcoal-900 text-brass-400">
        <Icon size={18} />
      </span>
      <div>
        <p className="font-medium text-charcoal-900">{title}</p>
        <p className="text-sm text-charcoal-900/55">{text}</p>
      </div>
    </div>
  )
}
