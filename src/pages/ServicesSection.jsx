import ServiceTile from "../components/ServiceTile";
import Button from "../components/Button";
import PolicyCard from "../components/PolicyCard";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";
import useEmail from "../emailStore";

const ServicesSection = () => {
  const { setEmailMessage, setSubject } = useEmail();
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });
  useGSAP(() => {
    const networkSplit = SplitText.create(".service-title", {
      type: "chars",
    });
    const serviceTl = gsap.timeline();

    serviceTl
      .from(networkSplit.chars, {
        yPercent: 200,
        opacity: 0,
        ease: "power1.inOut",
        stagger: 0.02,
        scrollTrigger: {
          trigger: ".services-section",
          start: "top 90%",
          end: "20% 90%",
          // markers: true,
          scrub: true,
        },
      })
      .from(
        ".service-tile",
        {
          yPercent: 100,
          ease: "power1.inOut",
          opacity: 0,
          stagger: 0.02,
          scrollTrigger: {
            trigger: ".services-section",
            start: "top 90%",
            end: "50% 90%",
            // markers: true,
            scrub: true,
          },
        },
        "-=1",
      )
      .from(".policy-card", {
        xPercent: 100,
        ease: "power1.inOut",
        opacity: 0,
        stagger: 0.05,
        // duration: 2,
        scrollTrigger: {
          trigger: ".services-section",
          start: "45% 50%",
          end: "65% 50%",
          // markers: true,
          scrub: !isMobile,
        },
      })
      .from(".policy-block", {
        xPercent: -100,
        ease: "power1.inOut",
        opacity: 0,
        scrollTrigger: {
          trigger: ".services-section",
          start: "45% 50%",
          end: "65% 50%",
          // markers: true,
          scrub: !isMobile,
        },
      });
  });
  const services = [
    {
      title: "Strategic Planning & Business Clarity",
      description:
        "We help founders and solopreneurs define their vision, set clear goals, and map out a practical strategy for sustainable growth.",
      image: "/image.jpg",
    },
    {
      title: "Process Optimization & Operational Excellence",
      description:
        "We streamline workflows, remove inefficiencies, and improve operational performance to help businesses operate more efficiently and scale effectively.",
      image: "/service_2.jpg",
    },
    {
      title: "Project & Momentum Management",
      description:
        "We help teams keep projects moving forward with clear priorities, structured execution, and consistent progress toward key goals.",
      image: "/service_1.png",
    },
    {
      title: "Founder & Solopreneur Support",
      description:
        "We support founders with practical guidance, structure, and strategic clarity to help them grow and manage their businesses effectively.",
      image: "/service_3.jpg",
    },
    {
      title: "Idea to Action Consulting",
      description:
        "We help turn ideas into actionable plans by defining clear steps, priorities, and strategies to move concepts into real execution.",
      image: "/service_4.jpg",
    },
  ];

  const policies = [
    {
      title: "Retainer",
      description:
        "A long-term partnership with consistent operational support. Perfect for founders who want stability, continuity, and the freedom to focus on growth while operations run smoothly.",
      period: "6 MONTHS",
    },
    {
      title: "Fixed Term",
      description:
        "Dedicated support for a specific season. Ideal for launches, restructuring, or service rollouts where you need reliable operational leadership for a set period of time.",
      period: "3 MONTHS",
    },
    {
      title: "Project-based",
      description:
        "Clear, targeted delivery of a specific initiative such as SOP creation, workflow redesign, or team restructuring with a defined scope and measurable outcomes.",
      period: null,
    },
    {
      title: "Hybrid Support",
      description:
        "A customized mix of strategic guidance and hands-on execution. Great for solopreneurs who need both a thought partner and someone to implement their vision.",
      period: null,
    },
  ];
  return (
    <section
      className="pt-0 md:pt-30 pb-40 px-10 lg:px-70 z-80 min-h-screen bg-white services-section flex w-full items-center flex-col"
      id="services"
    >
      <h1 className="text-5xl font-bold mb-20 text-center service-title">
        our <span className="text-accent">services.</span> what we do.
      </h1>
      <ul className="flex justify-center items-center flex-col list-none">
        {services.map((service) => (
          <ServiceTile
            title={service.title}
            description={service.description}
            image={service.image}
          />
        ))}
      </ul>
      <div className="grid md:grid-cols-5 mt-20 md:gap-12">
        <div className="col-span-2 py-20 policy-block">
          <h1 className="text-5xl font-bold">
            our service <span className="text-accent">policy.</span>
          </h1>
          <p className="text-fg-2 text-justify mt-10 leading-8">
            We intentionally limit the number of clients we work with at any
            given time so we can partner closely with each founder and give
            their business the focus it deserves. Every engagement is hands-on,
            tailored, and designed to deliver meaningful results. When spaces
            are filled, new clients can join a short waitlist to secure the next
            opening.
          </p>
          <a
            href="#contact"
            onClick={() => {
              setEmailMessage(
                "I would like to join the waitlist for a schedule with Liora Vita...",
              );
              setSubject("Application for Schedule Waitlist");
            }}
          >
            <Button
              title="Join the Schedule"
              style="bg-fg-1 text-white hover:bg-accent mt-10"
            />
          </a>
        </div>
        <div className="col-span-3 grid md:grid-cols-2 gap-4">
          {policies.map((policy) => (
            <PolicyCard
              title={policy.title}
              description={policy.description}
              period={policy.period}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
