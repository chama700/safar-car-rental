import { Hero } from '../components/home/Hero'
import { Manifesto } from '../components/home/Manifesto'
import { Collection } from '../components/home/Collection'
import { Spotlight } from '../components/home/Spotlight'
import { WhyUs } from '../components/home/WhyUs'
import { Discover } from '../components/home/Discover'
import { ServicesList } from '../components/home/ServicesList'
import { Testimonials } from '../components/home/Testimonials'
import { FinalCta } from '../components/home/FinalCta'
import { useDocumentTitle } from '../lib/hooks'

export default function Home() {
  useDocumentTitle('')
  return (
    <>
      <Hero />
      <Manifesto />
      <Collection />
      <Spotlight />
      <WhyUs />
      <Discover />
      <ServicesList />
      <Testimonials />
      <FinalCta />
    </>
  )
}
