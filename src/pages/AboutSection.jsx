import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import SplineModel from "../components/SplineModel";
import AboutCard from "../components/AboutCard";
import { MdVerified } from "react-icons/md";
import { FaHandHoldingHeart } from "react-icons/fa";
import { CgGym } from "react-icons/cg";
import { useMediaQuery } from "react-responsive";
const AboutSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });
  const aboutCards = [
    {
      title: "15+",
      subtitle: "years of experience",
      icon: null,
      description:
        "Liora Vita boasts of 15+ years of consulting and professional services experience, grounded in strategy, excellence, and measurable results that drive confident business growth.",
      color1: "#00503d",
      color2: "#E6FFF9",
    },
    {
      title: "Trusted",
      subtitle: null,
      icon: <MdVerified size={20} />,
      description:
        "Trusted by founders and solopreneurs, from pension trustees and short-term rental hosts to service providers, to bring clarity and build sustainable growth.",
      color1: "#435000",
      color2: "#F6FFE6",
    },
    {
      title: "Supportive",
      subtitle: null,
      icon: <FaHandHoldingHeart size={20} />,
      description:
        "We have a track record supporting founders and solopreneurs, from pension trustees and short-term rental hosts to service providers, guiding them to clarity and sustainable business growth.",
      color1: "#003750",
      color2: "#E6F3FF",
    },
    {
      title: "Dedicated",
      subtitle: null,
      icon: <CgGym size={20} />,
      description:
        "Recognized for reliability and follow-through, carrying the torch for founders to ensure projects keep moving forward and momentum never stalls.",
      color1: "#500025",
      color2: "#FFE6F0",
    },
  ];
  useGSAP(() => {
    const paragraphSplit = SplitText.create(".about-paragraph", {
      type: "words",
      linesClass: "paragraph-line",
    });

    const aboutTL = gsap.timeline();
    aboutTL
      .from(".about-title", {
        yPercent: 30,
        opacity: 0,
        ease: "power.inOut",
        duration: 1,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 30%",
          end: "20% 30%",
          scrub: !isMobile,
          // markers: true,
        },
      })
      .from(paragraphSplit.words, {
        yPercent: 120,
        opacity: 0,
        stagger: 0.02,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 30%",
          end: "15% 30%",
          // markers: true,
          scrub: !isMobile,
        },
      });

    gsap.from(".about-card", {
      yPercent: 50,
      ease: "circ.inOut",
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      scrollTrigger: {
        trigger: ".about-section",
        start: "20% 35%",
        end: "40% 35%",
        // scrub: true,
        // markers: true,
      },
    });

    gsap.from(".spline", {
      ease: "power1.inOut",
      opacity: 0,
      yPercent: 30,
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 35%",
        end: "20% 35%",
        scrub: true,
      },
    });
  });

  return (
    <section
      className="min-h-screen bg-white pt-0 about-section pb-40 px-10 lg:px-70 z-80 top-0"
      id="about"
    >
      <div className="mt-20 grid grid-cols-2">
        <div className="flex flex-col justify-center col-span-2 md:col-span-1">
          <h1 className="text-5xl font-bold about-title">
            what does <span className="text-accent">Liora Vita</span> represent?
            who are we?
          </h1>
          <p className="text-fg-2 leading-8 mt-16 text-justify w-19/20 about-paragraph">
            We are a strategic consulting partner with 15+ years of experience
            helping founders, solopreneurs, and independent business owners
            navigate complexity and achieve sustainable growth. Combining deep
            expertise in strategy, process excellence, and actionable execution,
            we guide clients from clarity to impact — turning ambitious ideas
            into practical plans that deliver results. Known for reliability,
            fresh perspective, and unwavering follow-through, we ensure momentum
            never stalls, projects move forward, and business growth is built on
            confidence.
          </p>
        </div>
        <div className="hidden md:block overflow-hidden w-full spline">
          <SplineModel />
        </div>
      </div>
      <div className="grid md:grid-cols-4 gap-4 w-full mt-10 md:mt-0">
        {aboutCards.map((card) => (
          <AboutCard
            title={card.title}
            subtitle={card.subtitle}
            color1={card.color1}
            color2={card.color2}
            description={card.description}
            icon={card.icon}
          />
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
