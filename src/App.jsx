import HeroSection from "./pages/HeroSection";
import AboutSection from "./pages/AboutSection";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import QuoteSection from "./pages/QuoteSection";
import ServicesSection from "./pages/ServicesSection";
import Navbar from "./components/Navbar";
import TestimonialsSection from "./pages/TestimonialsSection";
import NetworkSection from "./pages/NetworkSection";
import ContactSection from "./pages/ContactSection";
import { Toaster } from "react-hot-toast";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
function App() {
  return (
    <>
      <Toaster />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <QuoteSection />
      <ServicesSection />
      <TestimonialsSection />
      <NetworkSection />
      <ContactSection />
    </>
  );
}

export default App;
