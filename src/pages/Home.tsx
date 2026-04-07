import Ticker from '../components/Ticker'
import Hero from '../components/Hero'
import Products from '../components/Products'
import WhyUs from '../components/WhyUs'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Products />
      {/* <Mentorship /> */}
      <WhyUs />
      <Contact />
    </>
  )
}
