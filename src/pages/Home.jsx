import Hero from '../components/Hero.jsx'
import FeaturedListings from '../components/FeaturedListings.jsx'
import Stats from '../components/Stats.jsx'
import WhyUs from '../components/WhyUs.jsx'
import AgentsPreview from '../components/AgentsPreview.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CtaBand from '../components/CtaBand.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="pt-20">
        <FeaturedListings />
      </div>
      <Stats />
      <WhyUs />
      <AgentsPreview />
      <Testimonials />
      <CtaBand />
    </>
  )
}
