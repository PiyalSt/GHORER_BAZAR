// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "./style.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import assets from "../../../assets/assets";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

const BannerSlider = () => {
  return (
    <Swiper
      spaceBetween={50}
      slidesPerView={1}
      pagination={true}
      navigation={true}
      loop={true}
      autoplay={true}
      modules={[Pagination, Navigation, Autoplay]}
      className="w-full h-full"
    >
      <SwiperSlide className="w-full h-full">
        <img
          className="w-full h-100 rounded-lg"
          src={assets.banner_01}
          alt=""
        />
      </SwiperSlide>
      <SwiperSlide className="w-full">
        <img
          className="w-full h-100 rounded-lg"
          src={assets.banner_02}
          alt=""
        />
      </SwiperSlide>
      <SwiperSlide className="w-full">
        <img
          className="w-full h-100 rounded-lg"
          src={assets.banner_03}
          alt=""
        />
      </SwiperSlide>
    </Swiper>
  );
};

export default BannerSlider;
