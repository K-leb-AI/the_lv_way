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
  const testimonials = [
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
    {
      name: "James Doe",
      title: "Short-Term Rental Business Owner",
      description:
        "Running my short-term rental business always left me with a backlog of tasks I never got around to. Liora Vita didn’t just organise my systems, Liora Vita cleared items that had been sitting on my to-do list for months. The relief was instant.",
    },
  ];
  return (
    <section className="z-80 min-h-screen bg-white testimonials-section w-full flex flex-col items-center justify-between pb-10">
      <TestimonialCarousel list={testimonials} forward={false} index={1} />
      <div className="flex items-center flex-col px-10 mb-6 md:mb-0">
        <h1 className="text-5xl font-bold text-center md:w-1/2 testimonial-title overflow-hidden">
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
