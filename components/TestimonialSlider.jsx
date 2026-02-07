import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonialData = [
  {
    image: "/t-avt-1.png",
    name: "Ahmed Hassan",
    position: "CEO, TechVision Solutions",
    message:
      "Maham's expertise in full-stack development is exceptional. She delivered our MERN stack application ahead of schedule with clean, maintainable code. Her attention to detail and problem-solving skills are outstanding!",
  },
  {
    image: "/t-avt-2.png",
    name: "Fatima Zahra",
    position: "Founder, Digital Oasis",
    message:
      "Working with Maham on our web platform was a fantastic experience. Her knowledge of React and Next.js helped us create a blazing-fast, SEO-optimized website. Highly recommended for any modern web project!",
  },
  {
    image: "/t-avt-3.png",
    name: "Ibrahim Malik",
    position: "Product Manager, CloudSync",
    message:
      "Maham's backend development skills with Node.js and Django are top-notch. She built a robust API system that handles thousands of requests seamlessly. Her communication throughout the project was excellent.",
  },
  {
    image: "/t-avt-1.png",
    name: "Zainab Ali",
    position: "Marketing Director, BrandHub",
    message:
      "Maham created stunning graphic designs for our social media campaigns. Her creativity and understanding of visual aesthetics helped us increase engagement by 40%. She's a true design professional!",
  },
  {
    image: "/t-avt-2.png",
    name: "Omar Farooq",
    position: "CTO, DataFlow Systems",
    message:
      "Exceptional database architecture and implementation! Maham set up our PostgreSQL and MongoDB databases with perfect optimization. Her expertise in both SQL and NoSQL databases is impressive.",
  },
];

const TestimonialSlider = () => {
  return (
    <Swiper
      navigation
      pagination={{
        clickable: true,
      }}
      modules={[Navigation, Pagination]}
      className="h-[400px]"
    >
      {testimonialData.map((person, i) => (
        <SwiperSlide key={i}>
          <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
            {/* avatar, name, position */}
            <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
              <div className="flex flex-col justify-center text-center">
                {/* avatar */}
                <div className="mb-2 mx-auto">
                  <Image
                    src={person.image}
                    width={100}
                    height={100}
                    alt={person.name}
                  />
                </div>

                {/* name */}
                <div className="text-lg">{person.name}</div>

                {/* position */}
                <div className="text-[12px] uppercase font-extralight tracking-widest">
                  {person.position}
                </div>
              </div>
            </div>

            {/* quote & message */}
            <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20">
              {/* quote icon */}
              <div className="mb-4">
                <FaQuoteLeft
                  className="text-4xl xl:text-6xl text-white/20 mx-auto md:mx-0"
                  aria-aria-hidden
                />
              </div>

              {/* message */}
              <div className="xl:text-lg text-center md:text-left">
                {person.message}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;
