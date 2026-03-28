import Lottie from "lottie-react";
import animationFile1 from "../assets/Multiple-Line-Chart-Green-remix.json";
import animationFile2 from "../assets/Line-Chart-User-Acquisition-remix.json";
import CountUp from "react-countup";
import gsap from "gsap";
import { SplitText } from "gsap/src/SplitText";
import { useGSAP } from "@gsap/react";

const TransitionImages = () => {
  useGSAP(() => {
    const testimonialSplit = SplitText.create(".testimonial", {
      type: "words",
    });

    gsap.from(testimonialSplit.words, {
      yPercent: 50,
      opacity: 0,
      stagger: 0.06,
    });
  });
  return (
    <div className="hidden w-full lg:grid grid-cols-2 mt-20 gap-4 items-start">
      <div className="col-span-1 bg-white h-120 rounded-[20px] overflow-hidden shadow-lg grid place-items-center">
        <Lottie animationData={animationFile1} loop autoplay />
      </div>

      <div className="w-full grid grid-cols-2 grid-rows-2 max-h-120 gap-4">
        <div className="col-span-1 row-span-2 bg-white rounded-[20px] overflow-hidden shadow-lg grid place-items-center">
          <Lottie animationData={animationFile2} loop autoplay />
        </div>
        <div className="col-span-1 row-span-1 bg-white shadow-lg rounded-[20px] px-8 py-6 flex flex-col justify-center items-center">
          <p className="text-sm text-center text-fg-2">We have worked with</p>
          <CountUp
            start={0}
            end={100}
            duration={10}
            delay={0}
            suffix="+"
            redraw={true}
          >
            {({ countUpRef }) => (
              <div className="flex">
                <span
                  ref={countUpRef}
                  className="text-6xl my-2 font-bold text-center block leading-tight"
                />
              </div>
            )}
          </CountUp>
          <p className="text-sm text-center text-fg-2 leading-tight">
            satisfied startups, solopreneurs, and SMEs who have scaled with us.
          </p>
        </div>
        <div className="col-span-1 row-span-1 bg-white rounded-[20px] shadow-lg px-12 py-8 flex flex-col justify-between">
          <p className="text-justify text-fg-2 italic font-bold testimonial overflow-hidden">
            "Liora Vita didn’t just organise my systems, they cleared items that
            had been sitting on my to-do list for months. The relief was
            instant."
          </p>
          <div className="flex gap-4 items-center">
            <p className="aspect-square w-14 rounded-xl bg-accent grid place-items-center text-2xl font-bold text-white">
              J
            </p>
            <div>
              <p className="text-fg-1 font-bold">James Asante</p>
              <p className="text-fg-2 text-sm">Massage Therapist</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitionImages;
