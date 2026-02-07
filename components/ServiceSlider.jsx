import Link from "next/link";
import {
  RxCrop,
  RxPencil2,
  RxDesktop,
  RxReader,
  RxRocket,
  RxArrowTopRight,
} from "react-icons/rx";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxDesktop,
    title: "Full Stack Development",
    description: "Building scalable web applications using MERN stack and modern tools.",
    link: "https://github.com/MahamAli4",
  },
  {
    Icon: RxRocket,
    title: "Backend Development",
    description: "Robust server-side logic and database integration using Node.js and Python Django.",
    link: "https://github.com/MahamAli4",
  },
  {
    Icon: RxPencil2,
    title: "Graphic Design",
    description: "Creating visually appealing social media posts, logos, and web designs.",
    link: "https://www.behance.net/mahamalifa",
  },
  {
    Icon: RxReader,
    title: "Teaching & Mentoring",
    description: "Instructional leadership and clear communication for language and tech.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => {
        const CardContent = (
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        );

        return (
          <SwiperSlide key={i}>
            {item.link ? (
              <Link href={item.link} target="_blank" rel="noopener noreferrer">
                {CardContent}
              </Link>
            ) : (
              CardContent
            )}
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default ServiceSlider;
