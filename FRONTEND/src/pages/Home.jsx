import assets, { brand, top_product } from "../assets/assets";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import BannerSlider from "../components/slider/banner/BannerSlider";
import CategorySlider from "../components/slider/CategorySlider";

const Home = () => {
  return (
    <div className="px-12 bg-gray-100">
      <div className="w-full flex gap-8 py-8">
        <div className="w-4/6">
          <BannerSlider />
        </div>
        <div className="w-2/6 h-100">
          <img
            className="w-full h-full object-cover rounded-lg"
            src={assets.poster}
            alt=""
          />
        </div>
      </div>

      <div>
        <div className="text-center">
          <h2 className="text-2xl font-medium text-gray-900">
            Featured Categories
          </h2>
        </div>
        <div className="py-8">
          <CategorySlider />
        </div>
      </div>

      <div>
        <div className="text-center">
          <h2 className="text-3xl font-medium text-gray-900">
            Top Selling Products
          </h2>
        </div>

        <div className="py-8 grid grid-cols-2 gap-8">
          {top_product.map((item) => (
            <div
              key={item.id}
              className="w-full flex items-center gap-6 p-4 bg-white rounded-lg group"
            >
              <div className="cursor-pointer">
                <img
                  className="w-80 group-hover:scale-105 transition-all duration-300"
                  src={item.image}
                  alt=""
                />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl text-gray-800 font-medium group-hover:text-amber-400 transition-all duration-200 cursor-pointer">
                  {item.name}
                </h2>
                <div className="flex items-center gap-4">
                  <h2 className="text-base text-gray-800 font-bold">
                    ৳{item.newPrice}
                  </h2>
                  <h4 className="text-sm text-red-400 font-bold line-through">
                    ৳{item.oldPrice}
                  </h4>
                </div>
                <div className="text-xs py-1.5 bg-amber-400 w-fit px-3 text-gray-50 rounded-2xl">
                  Save ৳50
                </div>
                <div>
                  <div className="space-x-4 py-2">
                    <button className="py-2 px-4 border-2 border-amber-400 text-sm rounded-xl font-medium text-amber-500 hover:text-white hover:bg-amber-400 cursor-pointer transition-all duration-200">
                      Add To Cart
                    </button>
                    <button className="py-2 px-4 border-2 border-amber-400 text-sm rounded-xl font-medium text-white bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-200">
                      Bundle Offers
                    </button>
                  </div>
                  <div className="py-2 px-4 border-2 border-amber-400 text-sm rounded-xl font-medium text-amber-500 text-center hover:text-white hover:bg-amber-400 cursor-pointer transition-all duration-200">
                    Buy Now
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-start space-y-1">
          <h2 className="text-xl font-bold text-gray-900">Our Brands</h2>
          <div className="w-full h-1 bg-gray-200 relative">
            <div className="absolute bottom-0 w-14 h-1 bg-amber-400 rounded-full"></div>
          </div>
        </div>

        <div className="py-8 w-full flex items-center gap-4">
          {brand.map((item) => (
            <div
              key={item.id}
              className="w-90 h-20 flex items-center justify-center bg-white rounded-lg shadow"
            >
              <img className="w-30" src={item.image} alt="" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-start space-y-1">
          <h2 className="text-xl font-bold text-gray-900">All Natural Honey</h2>
          <div className="w-full h-1 bg-gray-200 relative">
            <div className="absolute bottom-0 w-14 h-1 bg-amber-400 rounded-full"></div>
          </div>
        </div>

        <div className="w-full grid grid-cols-5 gap-4 py-8">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>

      <div className="w-full h-110 rounded-lg py-8 overflow-hidden">
        <img
          className="w-full h-full object-cover rounded-lg hover:scale-105 transition-all overflow-hidden duration-200"
          src={assets.long_poster}
          alt=""
        />
      </div>

      <div>
        <div className="text-start space-y-1">
          <h2 className="text-xl font-bold text-gray-900">Organic Certified</h2>
          <div className="w-full h-1 bg-gray-200 relative">
            <div className="absolute bottom-0 w-14 h-1 bg-amber-400 rounded-full"></div>
          </div>
        </div>

        <div className="w-full grid grid-cols-5 gap-4 py-8">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
      
      <div className="w-full">
        <div className="text-start space-y-1">
          <h2 className="text-xl font-bold text-gray-900">Just For You</h2>
          <div className="w-full h-1 bg-gray-200 relative">
            <div className="absolute bottom-0 w-14 h-1 bg-amber-400 rounded-full"></div>
          </div>
        </div>

        <div className="w-full grid grid-cols-5 gap-4 py-8">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>

        <div className="w-full! flex items-center justify-center">
          <button className="py-2 px-8 border-2 border-amber-400 text-sm rounded-xl font-medium text-amber-500 text-center hover:text-white hover:bg-amber-400 cursor-pointer transition-all duration-200 active:scale-95">Load more</button>
        </div>
      </div>

      <div>
        <div className="text-start space-y-1">
          <h2 className="text-xl font-bold text-gray-900">Customer Review</h2>
          <div className="w-full h-1 bg-gray-200 relative">
            <div className="absolute bottom-0 w-14 h-1 bg-amber-400 rounded-full"></div>
          </div>
        </div>

        <div className="w-full flex items-center gap-8 py-8">
          <div className="py-8 px-6 space-y-4 bg-white shadow rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-15 h-15 rounded-full bg-amber-400 border-2 border-amber-800"></div>
              <div>
                <h2 className="text-sm text-gray-900 font-bold">PiyalSt</h2>
                <h4 className="text-xs text-gray-800 tracking-wide">
                  piyalst@gmail.com
                </h4>
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              আমি একজন ঘরের বাজারের নিয়মিত কাস্টমার। আমি শুধু ঘরের বাজার থেকে
              এই যে প্রোডাক্ট আনি এমন নয়। আমি অনেক জায়গা থেকে এই প্রোডাক্ট
              এনেছি। তবে আমার মতে এসব পেজ থেকে ঘরের বাজার সেরা।
            </p>
          </div>
          <div className="py-8 px-6 space-y-4 bg-white shadow rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-15 h-15 rounded-full bg-amber-400 border-2 border-amber-800"></div>
              <div>
                <h2 className="text-sm text-gray-900 font-bold">PiyalSt</h2>
                <h4 className="text-xs text-gray-800 tracking-wide">
                  piyalst@gmail.com
                </h4>
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              আমি একজন ঘরের বাজারের নিয়মিত কাস্টমার। আমি শুধু ঘরের বাজার থেকে
              এই যে প্রোডাক্ট আনি এমন নয়। আমি অনেক জায়গা থেকে এই প্রোডাক্ট
              এনেছি। তবে আমার মতে এসব পেজ থেকে ঘরের বাজার সেরা।
            </p>
          </div>
        </div>
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
