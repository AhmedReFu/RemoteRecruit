import Hero from './components/sections/Hero'
import GlobalReach from './components/sections/GlobalReach'
import FeeFree from './components/sections/FeeFree'
import ShowcaseTalents from './components/sections/ShowcaseTalents'
import CallToAction from './components/sections/CallToAction'
import CommonQuestions from './components/sections/CommonQuestions'
import Pricing from './components/sections/Pricing'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/ui/ScrollToTop'

export default function App() {
  return (
    <>
      <main>
        <Hero />

        {/* three alternating feature blocks share a vertical rhythm */}
        <div className="container-px space-y-28 py-24">
          <GlobalReach />
          <FeeFree />
          <ShowcaseTalents />
        </div>

        <CallToAction />
        <CommonQuestions />
        <Pricing />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}
