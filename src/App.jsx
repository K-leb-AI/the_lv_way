import HeroSection from "./pages/HeroSection";
import AboutSection from "./pages/AboutSection";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import QuoteSection from "./pages/QuoteSection";
import ServicesSection from "./pages/ServicesSection";
import Navbar from "./components/Navbar";
import TestimonialsSection from "./pages/TestimonialsSection";
import NetworkSection from "./pages/NetworkSection";
import ContactSection from "./pages/ContactSection";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
function App() {
  // useGSAP(() => {
  //   ScrollSmoother.create({
  //     smooth: true,
  //     effects: true,
  //   });
  // });
  return (
    <>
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
