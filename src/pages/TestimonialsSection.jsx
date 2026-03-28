import TestimonialCarousel from "../components/TestimonialCarousel";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";

const TestimonialsSection = () => {
  useGSAP(() => {
    const testimonialSplit = SplitText.create(".testimonial-title", {
      type: "chars",
    });
    const paragraphSplit = SplitText.create(".testimonial-paragraph", {
      type: "words",
      linesClass: "paragraph-line",
    });

    const testimonialTL = gsap.timeline();

    testimonialTL
      .from(testimonialSplit.chars, {
        yPercent: 200,
        opacity: 0,
        ease: "power1.inOut",
        stagger: 0.02,
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "top 50%",
          end: "20% 50%",
          //   markers: true,
          scrub: true,
        },
      })
      .from(paragraphSplit.words, {
        yPercent: 200,
        opacity: 0,
        ease: "power1.inOut",
        stagger: 0.02,
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "top 50%",
          end: "30% 50%",
          //   markers: true,
          scrub: true,
        },
      });
  });
  // const testimonials = [
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  //   {
  //     name: "James Doe",
  //     title: "Short-Term Rental Business Owner",
  //     description:
  //       "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
  //   },
  // ];

  const testimonials = [
    {
      name: "Amara Mensah",
      title: "E-commerce Startup Founder",
      description:
        "Launching my online store felt overwhelming until I worked with Liora Vita. They helped me streamline operations and focus on what truly mattered. Within weeks, I had clarity and a system that actually worked.",
    },
    {
      name: "David Osei",
      title: "Fintech Co-founder",
      description:
        "We had the vision but lacked structure. Liora Vita stepped in and aligned our processes, making execution much smoother. It felt like finally having a roadmap instead of guessing every step.",
    },
    {
      name: "Linda Kwarteng",
      title: "Wellness Brand Owner",
      description:
        "I was juggling too many roles in my business and constantly behind. Liora Vita helped me simplify everything and reclaim my time. The difference in my productivity has been incredible.",
    },
    {
      name: "Michael Addo",
      title: "Tech Startup Founder",
      description:
        "Before working with Liora Vita, our team struggled with direction. They brought structure, clarity, and practical systems that we still use daily. It completely changed how we operate.",
    },
    {
      name: "Efua Boateng",
      title: "Creative Agency Owner",
      description:
        "I had ideas but no clear systems to execute them. Liora Vita helped me organize my workflows and prioritize effectively. Now my business runs with far less stress.",
    },
    {
      name: "Kwame Asante",
      title: "Logistics Startup Founder",
      description:
        "We were stuck in constant firefighting mode. Liora Vita helped us build systems that reduced chaos and improved efficiency. It finally feels like we’re in control.",
    },
    {
      name: "Nadia Ibrahim",
      title: "Digital Product Creator",
      description:
        "I kept postponing important tasks because everything felt scattered. Liora Vita helped me bring structure and actually get things done. The clarity alone was worth it.",
    },
    {
      name: "Samuel Okoro",
      title: "SaaS Startup Co-founder",
      description:
        "Our growth was slowing because of internal bottlenecks. Liora Vita identified the gaps and helped us fix them quickly. We’ve seen a noticeable improvement in how we scale.",
    },
    {
      name: "Zainab Bello",
      title: "Fashion Startup Owner",
      description:
        "Managing my business felt chaotic and exhausting. Liora Vita introduced systems that made everything smoother and easier to manage. I finally feel confident running my operations.",
    },
    {
      name: "Tunde Balogun",
      title: "Marketing Consultant",
      description:
        "I had clients but no real structure behind my work. Liora Vita helped me organize my processes and improve delivery. It made a huge difference in both efficiency and client satisfaction.",
    },
  ];
  return (
    <section
      className="z-80 min-h-screen bg-white testimonials-section w-full flex flex-col items-center justify-between pb-10"
      id="testimonials"
    >
      <TestimonialCarousel list={testimonials} forward={false} index={1} />
      <div className="flex items-center flex-col px-10 mb-6 md:mb-0">
        <h1 className="text-5xl font-bold text-center md:w-6/10 testimonial-title overflow-hidden">
          don’t take our word for it.
          <span className="text-accent">&nbsp; our works speak too!</span>
        </h1>
        <p className="text-fg-2 md:w-2/3 mt-10 text-center testimonial-paragraph overflow-hidden">
          We have worked with a total of 45 startups and entrepreneurs and they
          have nothing but pleasant experiences with Liora Vita. Take a look
          around
        </p>
      </div>
      <TestimonialCarousel list={testimonials} forward={true} index={2} />
    </section>
  );
};

export default TestimonialsSection;
