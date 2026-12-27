import React from "react";
import assets from "../assets/assets";
import { IoSearch } from "react-icons/io5";
import { TbMap2 } from "react-icons/tb";
import { LuUser } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { CgMenuRight } from "react-icons/cg";
import { IoIosArrowDown } from "react-icons/io";

const Navbar = () => {
  return (
    <div>
      {/* TOP SECTION */}
      <div className="w-full flex items-center justify-between py-4 px-12">
        <div className="w-30">
          <img src={assets.logo} alt="" />
        </div>
        <div className="w-1/3 relative">
          <input
            className="w-full py-2.5 bg-gray-100 rounded-full outline-amber-400 text-gray-900 pl-4 text-base"
            type="text"
            placeholder="Search your products..."
          />
          <IoSearch className="absolute top-1/2 -translate-y-1/2 right-4 text-lg" />
        </div>
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center group cursor-pointer">
            <TbMap2 className="text-2xl text-gray-900 group-hover:text-amber-400 transition-all" />
            <h4 className="text-sm font-normal text-gray-800 group-hover:text-amber-400 transition-all">
              Track Order
            </h4>
          </div>
          <div className="flex flex-col items-center group cursor-pointer">
            <LuUser className="text-2xl text-gray-900 group-hover:text-amber-400 transition-all" />
            <h4 className="text-sm font-normal text-gray-800 group-hover:text-amber-400 transition-all">
              Sign In
            </h4>
          </div>
          <div className="flex flex-col items-center group cursor-pointer">
            <FaRegHeart className="text-2xl text-gray-900 group-hover:text-amber-400 transition-all" />
            <h4 className="text-sm font-normal text-gray-800 group-hover:text-amber-400 transition-all">
              WishList
            </h4>
          </div>
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="relative">
              <FiShoppingCart className="text-2xl text-gray-900 group-hover:text-amber-400 transition-all" />
              <div className="absolute -top-1 -right-3 w-5 h-5 rounded-full bg-amber-400 text-xs font-bold flex items-center justify-center text-white">
                2
              </div>
            </div>
            <h4 className="text-sm font-normal text-gray-800 group-hover:text-amber-400 transition-all">
              Cart
            </h4>
          </div>
          <div className="hidden">
            <CgMenuRight className="text-2xl text-gray-900 group-hover:text-amber-400 transition-all" />
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="w-full flex items-center gap-6 px-12 py-4 bg-green-950">
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Offer Zone
        </h4>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Combox
        </h4>
        <div className="flex items-center gap-2 text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          <h4>Honey</h4>
          <IoIosArrowDown />
        </div>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Oil & Ghee
        </h4>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Gurr
        </h4>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Dates
        </h4>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Spices
        </h4>
        <h4 className="text-white text-sm hover:text-amber-400 cursor-pointer transition-all">
          Nuts & Seeds
        </h4>
      </div>
    </div>
  );
};

export default Navbar;
