"use client";
import React, { useState, useEffect } from "react";
import "./Card.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Cards() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);

  const cardData = [
    {
      id: 1,
      imges: [
        "/Projects_img/IMG-20240514-WA0006.jpg",
        "/Projects_img/IMG-20240514-WA0007.jpg",
        "/Projects_img/IMG-20240514-WA0004.jpg",
      ],
      heading: "DAVIDSON HOMES",
      category: "REAL ESTATE",
      text: "Explore Davidson Homes, our latest real estate project meticulously crafted with cutting-edge technologies including Next.js, React, Tailwind CSS, Node.js, Sanity, and more. From stunning user interfaces to seamless backend functionality, this project exemplifies our commitment to excellence in design, development, and innovation. Immerse yourself in a world of luxury living and exceptional craftsmanship with Davidson Homes.",
    },
    {
      id: 2,
      imges: [
        "/Projects_img/IMG-20240514-WA0019.jpg",
        "/Projects_img/IMG-20240514-WA0020.jpg",
        "/Projects_img/IMG-20240514-WA0021.jpg",
      ],
      heading: "CUTS",
      category: "E COMMERCE",
      text: "Dive into CUTS, our latest E-commerce venture meticulously crafted with advanced technologies including React, Emotion, Next.js, GSAP, Node.js, Sanity, and more. This project exemplifies our dedication to delivering seamless user experiences and robust backend functionality. With innovative design elements and intuitive navigation, CUTS redefines online shopping, offering customers a seamless and immersive shopping journey. Experience the future of E-commerce with CUTS, where technology meets style and convenience.",
    },
    {
      id: 3,
      imges: [
        "/Projects_img/IMG-20240514-WA0024.jpg",
        "/Projects_img/IMG-20240514-WA0026.jpg",
        "/Projects_img/IMG-20240514-WA0027.jpg",
      ],
      heading: "BONOBOS",
      category: "E COMMERCE",
      text: "Explore Bonobos, our latest E-commerce endeavor crafted with state-of-the-art technologies including React, Next.js, Node.js, and more. This project epitomizes our commitment to delivering seamless online shopping experiences with intuitive user interfaces and robust backend functionality. Immerse yourself in a world of style and convenience with Bonobos, where cutting-edge technology meets effortless shopping.",
    },
    {
      id: 4,
      imges: [
        "/Projects_img/IMG-20240514-WA0050.jpg",
        "/Projects_img/IMG-20240514-WA0051.jpg",
        "/Projects_img/IMG-20240514-WA0052.jpg",
      ],
      heading: "VarKa",
      category: "E COMMERCE",
      text: "Step into VarKa, our latest E-commerce venture, meticulously crafted with leading-edge technologies including React, Next.js, Node.js, and more. This project showcases our unwavering dedication to delivering seamless online shopping experiences, blending intuitive user interfaces with robust backend functionality. Explore VarKa's immersive platform where innovation meets convenience, setting new standards in the realm of E-commerce.",
    },
    {
      id: 5,
      imges: [
        "/Projects_img/Capture.JPG",
        "/Projects_img/Capture03.JPG",
        "/Projects_img/Capture004.JPG",
      ],
      heading: "Cafe Rio",
      category: "RESTAURANT",
      text: "Explore Cafe Rio, our latest restaurant project crafted with cutting-edge technologies including React, Next.js, and Node.js. This project exemplifies our commitment to creating immersive digital experiences for restaurants, seamlessly blending intuitive interfaces with powerful backend functionality. Discover Cafe Rio's dynamic platform, where technology enhances the dining experience, inviting customers to indulge in culinary delights with ease and convenience.",
    },
    {
      id: 6,
      imges: [
        "/Projects_img/Capture-02.JPG",
        "/Projects_img/education-2.JPG",
        "/Projects_img/education_022.JPG",
      ],
      heading: "Mirown",
      category: "EDUCATIONAL",
      text: "Dive into Mirown, our educational platform meticulously crafted with modern technologies including React, Emotion, and Firebase. This project embodies our commitment to revolutionizing education through innovative digital solutions. With Mirown, students embark on a journey of immersive learning experiences, empowered by intuitive interfaces and seamless integration of educational resources. Explore Mirown and discover a new era of education where technology fosters curiosity, creativity, and lifelong learning.",
    },
    {
      id: 7,
      imges: [
        "/Projects_img/social-01.JPG",
        "/Projects_img/social-02.JPG",
        "/Projects_img/social-03.JPG",
      ],
      heading: "Viralocity",
      category: "Social Media",
      text: "Immerse yourself in Viralocity, our innovative social media platform built using cutting-edge technologies such as React, Emotion, and Firebase. At our agency, we're dedicated to redefining social media experiences with seamless interfaces and powerful features. With Viralocity, users engage in a dynamic online community, empowered by intuitive navigation and seamless integration of multimedia content. Experience Viralocity and unlock a new realm of social connectivity, where creativity thrives and connections flourish.",
    },
    {
      id: 8,
      imges: [
        "/Projects_img/browser-1.png",
        "/Projects_img/browser-3.png",
        "/Projects_img/browser-2.png",
      ],
      heading: "Minego Browser ",
      category: "Chromium Based Browser",
      text: " Revamped the New Tab Page: Within a tight deadline of 1 month, I spearheaded the redesign of the New Tab Page for Windows, macOS, and Linux platforms. The user experience was enhanced by implementing a contemporary layout, refining visual elements, and ensuring seamless navigation, tailored to user preferences. Developed Side Panel Integration in C++: Engineered a robust side panel feature, coded in C++, which seamlessly integrates with popular social media platforms such as Facebook and WhatsApp directly from the browser. This strategic addition provided users with a streamlined and cohesive browsing experience, merging web exploration with social connectivity. Reimagined the Settings Panel: Executed a comprehensive overhaul of the settings panel interface across Windows, macOS, and Linux. This included enhancing clarity, introducing intuitive categorizations, and streamlining configurations, thus empowering users to effortlessly tailor their browsing experience. Cross-team Collaboration: Engaged in close collaboration with UX/UI designers, product managers, and QA teams, ensuring the unified development and top-notch rollout of new modifications to the Minego Browser across all operating systems. User-Centric Development: With a focus on user feedback from Windows, macOS, and Linux users, I drove iterative design improvements that not only met but exceeded user expectations",
    },
  ];

  const [expandedCards, setExpandedCards] = useState({});

  const toggleCardExpansion = (id) => {
    setExpandedCards((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };
  const NextArrow = ({ onClick }) => {
    return (
      <button
        type="button"
        onClick={onClick}
        className="custom-next cursor-pointer absolute bottom-[-60px] right-0 z-[2000] border-2 border-solid border-light p-2 rounded-full transition-all shadow-DEFAULT hover:shadow-hover"
      >
        <img className="w-6 h-6 object-cover  " src="/arrow/right.svg" alt="" />
      </button>
    );
  };

  const PrevArrow = ({ onClick }) => {
    return (
      <button
        type="button"
        onClick={onClick}
        className="custom-prev cursor-pointer absolute bottom-[-60px] right-16 z-[2000] border-2 border-solid border-light p-2 rounded-full"
      >
        <img
          className=" cursor-pointer rotate-180 w-6 h-6 object-cover "
          src="/arrow/right.svg"
          alt=""
        />
      </button>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="bg-color">
      <div className="protofolio_container">
        <div className="protofolio_all_card">
          {cardData.map((data) => (
            <div key={data.id} className="portofolio-card" data-aos="fade-up">
              <Slider {...settings}>
                {data.imges.map((image, index) => (
                  <div key={index} className="protofolio-img">
                    <img
                      className="img_slide"
                      src={image}
                      alt={`Slide ${index}`}
                    />
                  </div>
                ))}
              </Slider>
              <h4 className="heading">{data.heading}</h4>
              <h5 className="text-light-2 text-base sm:text-lg md:text-[20px] lg:text-[20px] xl:text-[20px] font-[700] poppins-regular">
                {data.category}
              </h5>
              {expandedCards[data.id] ? (
                <p>{data.text}</p>
              ) : (
                <p>{data.text.substring(0, 150)}...</p>
              )}
              <button
                className="text-secondary font-bold"
                onClick={() => toggleCardExpansion(data.id)}
              >
                {expandedCards[data.id] ? "Read Less" : "Read More"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cards;
