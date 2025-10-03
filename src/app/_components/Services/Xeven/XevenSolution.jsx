"use client";
import React, { useEffect } from "react";
import "../Xeven/XeventSolution.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function XevenSolution() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  const xevenData = [
    {
      id: 1,
      img: "/why_athena_choose/why-choose-frame.webp",
      heading: "7+ Years of Experience",
      paragraph:
        "With over a decade of combined experience in web development and software engineering, Athena Sols brings a wealth of knowledge and expertise to every project. Our seasoned team has successfully delivered a wide range of projects, ensuring that your project is in capable hands.",
    },
    {
      id: 2,
      img: "/why_athena_choose/team250.webp",
      heading: "Team of 20+ Experts",
      paragraph:
        "Our diverse team of over 20 experts comprises talented developers, designers, project managers, and consultants. With a commitment to continuous learning and professional development, we deliver innovative solutions that drive business success.",
    },
    {
      id: 3,
      img: "/why_athena_choose/location.webp",
      heading: "Global Presence",
      paragraph:
        "With a global footprint spanning multiple continents, Athena Sols has established a presence in key markets around the world. Our distributed team enables us to deliver tailored solutions while providing round-the-clock support and collaboration.",
    },
    {
      id: 4,
      img: "/why_athena_choose/people driven.webp",
      heading: "People Driven",
      paragraph:
        "At Athena Sols, we invest in our people's growth and development, fostering a culture of collaboration and innovation. By empowering our team members, we ensure dedication to delivering exceptional results for our clients.",
    },
  ];

  return (
    <div className="xeven-cantainer">
      <div className="xevent-boxes">
        <div data-aos="fade-up" data-aos-delay="200">
          <Heading title2={"Why Choose Athena Solutions"} />
        </div>
        <div className="xeven-card">
          {xevenData.map((item, index) => {
            return (
              <div 
                key={item.id} 
                className="card" 
                data-aos="fade-up" 
                data-aos-delay={300 + (index * 200)}
              >
                <div className="img">
                  <img src={item.img} alt={item.heading} />
                </div>
                <div className="text">
                  <h3>{item.heading}</h3>
                  <p>{item.paragraph}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default XevenSolution;
