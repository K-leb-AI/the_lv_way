import { Swiper, SwiperSlide } from "swiper/react";
import TestimonialCard from "./TestimonialCard";

import "swiper/css";

import { Autoplay, FreeMode } from "swiper/modules";

function TestimonialCarousel(props) {
  return (
    <Swiper
      modules={[Autoplay, FreeMode]}
      loop={true}
      speed={8000}
      slidesPerView={1}
      breakpoints={{
        640: {
          slidesPerView: 1,
          spaceBetween: 0,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 0,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 0,
        },
      }}
      freeMode={{
        enabled: true,
        momentum: false,
      }}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
        reverseDirection: props.forward,
      }}
      allowTouchMove={false}
      id={`my-marquee-${props.index}`}
    >
      {props.list.map((testimonial, index) => (
        <SwiperSlide key={index}>
          <TestimonialCard {...testimonial} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default TestimonialCarousel;
