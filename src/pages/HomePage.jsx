import HeroSection from '../components/HeroSection'
import FeaturedCourses from '../components/FeaturedCourses'
import RegisterTrialSection from '../components/RegisterTrialSection'
import WhyChooseUs from '../components/WhyChooseUs'
import TrainingProgram from '../components/TrainingProgram'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCourses />
      <RegisterTrialSection />
      <WhyChooseUs />
      <TrainingProgram />
      <Testimonials />
      <Footer />
    </>
  )
}
