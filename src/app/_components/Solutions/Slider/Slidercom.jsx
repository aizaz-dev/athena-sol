"use client"
import React from "react";
import "../../Solutions/Slider/Slider.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Heading from "../../Heading/Heading";

function Slidercom() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 100,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
  };

  const students = [
    {
      id: 1,
      img: "/skills-icons/c.svg",
    },
    {
      id: 2,
      img: "/skills-icons/angular-3.svg",
    },
    {
      id: 3,
      img: "/skills-icons/c-1.svg",
    },
    {
      id: 4,
      img: "/skills-icons/c--4.svg",
    },
    {
      id: 5,
      img: "/skills-icons/contentful.svg",
    },
    {
      id: 6,
      img: "/skills-icons/directus.svg",
    },
    {
      id: 7,
      img: "/skills-icons/django.svg",
    },
    {
      id: 8,
      img: "/skills-icons/javascript.svg",
    },
    {
      id: 9,
      img: "/skills-icons/mongodb.svg",
    },
    {
      id: 10,
      img: "/skills-icons/mysql-3.svg",
    },
    {
      id: 11,
      img: "/skills-icons/next-js.svg",
    },
    {
      id: 12,
      img: "/skills-icons/nodejs.svg",
    },
    {
      id: 13,
      img: "/skills-icons/postgresql.svg",
    },
    {
      id: 14,
      img: "/skills-icons/python-009.svg",
    },
    {
      id: 15,
      img: "/skills-icons/react-m.svg",
    },
    {
      id: 16,
      img: "/skills-icons/react-native.svg",
    },
    {
      id: 17,
      img: "/skills-icons/tailwindcss.svg",
    },
    {
      id: 18,
      img: "/skills-icons/vitejs.svg",
    },
    {
      id: 19,
      img: "/skills-icons/vue-9.svg",
    },
    {
      id: 20,
      img: "/skills-icons/wordpress.svg",
    },
  ];
  return (
    <div className="bg-color">
      <div className="slider_main_container">
        <Heading sliderCompmy={"Technologies We Work With"} />
        <Slider {...settings}>
          {students.map((item, key) => {
            return (
              <div key={key} className="student_information">
                <img src={item.img} alt="" />
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
}

export default Slidercom;
