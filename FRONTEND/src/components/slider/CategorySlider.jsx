// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
// import "./style.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import assets, { featuredCategories } from "../../assets/assets";
import { Navigation } from "swiper/modules";

const CategorySlider = () => {
  return (
    <>
      {/* <Swiper
          spaceBetween={50}
          slidesPerView={5}
          navigation={true}
          loop={true}
          modules={[Navigation]}
          className="w-full h-full"
          >
          {featuredCategories.map((item) => (
          <SwiperSlide className="w-full h-full">
            <img
              className="w-full h-100 rounded-lg"
              src={item.image}
              alt=""
            />
          </SwiperSlide>
      ))}
      </Swiper> */}

      <div className="flex gap-10">
        {featuredCategories.map((item) => (
          <div key={item.id} className="w-40 flex flex-col items-center gap-2 rounded-lg group">
            <img className="w-full rounded-lg shadow group cursor-pointer" src={item.image} alt="" />
            <h2 className="text-sm text-center text-gray-800 font-medium group-hover:text-amber-400 transition-all duration-200">{item.name}</h2>
          </div>
        ))}
      </div>
    </>
  );
};

export default CategorySlider;
