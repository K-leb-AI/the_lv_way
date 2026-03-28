import Button from "../components/Button";
import TransitionImages from "../components/TransitionImages";
import gsap from "gsap";
import { SplitText } from "gsap/src/SplitText";
import { useGSAP } from "@gsap/react";
import useEmail from "../emailStore";

const HeroSection = () => {
  const { setEmailMessage, setSubject } = useEmail();
  useGSAP(() => {
    const firstSplit = SplitText.create(".first-title", {
      type: "chars",
    });
    const secondSplit = SplitText.create(".second-title", {
      type: "chars",
    });
    const paragraphSplit = SplitText.create(".title-paragraph", {
      type: "words, lines",
      linesClass: "paragraph-line",
    });

    const tl = gsap.timeline();

    tl.from(firstSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "circ.inOut",
      duration: 1.2,
    })
      .from(
        secondSplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "circ.inOut",
          duration: 1.2,
        },
        "-=1",
      )
      .from(
        paragraphSplit.words,
        {
          yPercent: 350,
          opacity: 0,
          stagger: 0.02,
          ease: "power1.inOut",
          duration: 1,
        },
        "-=0.8",
      )
      .from(
        ".talk-btn",
        {
          yPercent: 200,
          opacity: 0,
          ease: "circ.inOut",
          duration: 0.8,
        },
        "-=1",
      )
      .from(
        ".intro-about-btn",
        {
          yPercent: 200,
          opacity: 0,
          ease: "circ.inOut",
          duration: 0.8,
        },
        "-=.5",
      );
  });
  return (
    <section
      className="px-10 h-screen bg-bg-2 pt-10 lg:px-70 -mt-22 z-80 top-0"
      id="home"
    >
      <div className="w-full flex flex-col items-center">
        <h1 className="mt-80 md:mt-50 md:text-[58px] text-5xl leading-12 md:leading-22 font-bold text-center first-title overflow-hidden">
          Your Business <br />
        </h1>
        <h1 className="md:text-[58px] text-5xl leading-12 md:leading-25 font-bold text-center second-title overflow-hidden pb-8 text-accent">
          Artistically Designed
        </h1>
        <p className="text-center w-full md:w-1/2 mt-6 text-fg-2 title-paragraph overflow-hidden">
          We help solopreneurs and founders scale with ease by
          bringing structure, systems, and clarity to their business. With 15+
          years of consulting experience, we offer focused, high-touch
          support to a select group of clients so they can focus on what matters
          most.
        </p>
        <div className="mt-14 flex gap-2">
          <div className="talk-btn overflow-hidden">
            <a
              href="#contact"
              onClick={() => {
                setEmailMessage("Hello, I am interested in your services.");
                setSubject("Inquiry about services");
              }}
            >
              <Button
                title="Let's Talk"
                style="bg-fg-1 text-white hover:bg-accent"
              />
            </a>
          </div>
          <div className="intro-about-btn overflow-hidden">
            <a href="#about">
              <Button title="About Us" style="bg-button text-fg-1" />
            </a>
          </div>
        </div>
      </div>
      <TransitionImages />
    </section>
  );
};

export default HeroSection;
