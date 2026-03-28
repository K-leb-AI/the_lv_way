import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const QuoteSection = () => {
  useGSAP(() => {
    const quoteSplit = SplitText.create(".quote-text", {
      type: "words",
    });
    gsap.to(quoteSplit.words, {
      color: "#1c201a",
      ease: "power1.in",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".quote-section",
        start: "25% center",
        end: "50% center",
        scrub: true,
        // markers: true,
      },
    });

    gsap.from(".quote-name", {
      yPercent: 10,
      opacity: 0,
      ease: "power1.in",
      duration: 1,
      scrollTrigger: {
        trigger: ".quote-section",
        start: "25% center",
        end: "50% center",
        // markers: true,
      },
    });
  });
  return (
    <section
      className="pt-0 md:pt-30 pb-40 px-10 lg:px-70 z-80 min-h-screen bg-white py-20 quote-section flex justify-center items-center flex-col"
      id="quote"
    >
      <h1 className="text-4xl font-bold italic leading-12 text-center quote-text text-[#e2e9e6]">
        “We help founders and solopreneurs turn ambitious ideas into actionable
        plans, simplify complexity, and keep momentum moving forward,
        transforming challenges into clarity and growth!”
      </h1>
      <div className="flex justify-center items-center flex-col quote-name">
        <p className="mt-20 font-bold text-3xl">Mrs. Jane Doe</p>
        <p className="text-xl text-fg-2">CEO, Liora Vita</p>
      </div>
    </section>
  );
};

export default QuoteSection;
