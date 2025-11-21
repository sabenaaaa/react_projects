import React from "react";
import BannerImg from "../../assets/4547829.jpg";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0 bg-gradient-to-br from-purple-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-center">
          {/* image section */}
          <div data-aos="zoom-in" className="flex justify-center">
            <img
              src={BannerImg}
              alt=""
              className="max-w-[450px] h-[380px] w-full mx-auto object-cover rounded-3xl shadow-2xl border-4 border-white"
            />
          </div>

          {/* text details section */}
          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1
              data-aos="fade-up"
              className="text-4xl sm:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent"
            >
              Winter Sale up to 50% Off
            </h1>

            <p
              data-aos="fade-up"
              className="text-md text-gray-600 dark:text-gray-300 tracking-wide leading-6"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio.
            </p>

            <div className="flex flex-col gap-6">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="text-5xl shadow-md p-4 rounded-xl bg-purple-200 dark:bg-purple-400 text-purple-800" />
                <p className="font-semibold">Quality Products</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="text-5xl shadow-md p-4 rounded-xl bg-orange-200 dark:bg-orange-400 text-orange-800" />
                <p className="font-semibold">Fast Delivery</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-5xl shadow-md p-4 rounded-xl bg-green-200 dark:bg-green-400 text-green-800" />
                <p className="font-semibold">Easy Payment Method</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-5xl shadow-md p-4 rounded-xl bg-yellow-200 dark:bg-yellow-400 text-yellow-800" />
                <p className="font-semibold">Exclusive Offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
