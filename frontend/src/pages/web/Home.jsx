import TemplatesSection from "../../components/landing/Templates";
import Features from "../../components/landing/Features";
import HeroSection from "../../components/landing/HeroSection";
import HowItWorks from "../../components/landing/HowItWorks";
import Testimonial from "../../components/landing/Testimonial";
import PricingSection from "../../components/landing/PricingSection";
import Footer from "../../components/layout/Footer";
import Navebar from "../../components/layout/Navebar";

function Home() {
  return (
    <>
      <Navebar />
      <div className="w-full bg-blue-400/30">
        <HeroSection />
        <Features />
        <TemplatesSection />
        <HowItWorks />
        <PricingSection />
        <Testimonial />
      </div>
      <Footer />
    </>
  );
}

export default Home;
