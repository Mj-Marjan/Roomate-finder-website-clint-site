import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import SliderItem from "./SliderItem";
import { useEffect, useState } from "react";

const Slider = () => {
  const [slider, setSlider] = useState([]);

  useEffect(() => {
    fetch("/Slider.json")
      .then((res) => res.json())
      .then((data) => setSlider(data));
  }, []);

  if (slider.length === 0)
    return (
      <div className="h-[600px] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <div className="relative px-4 md:px-12 py-10">
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        modules={[EffectCoverflow, Autoplay, Pagination]}
        className="max-w-6xl mx-auto"
      >
        {slider.map((slide) => (
          <SwiperSlide
            key={slide.id}
            className="w-[300px] md:w-[400px] lg:w-[500px]"
          >
            <SliderItem slide={slide} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
