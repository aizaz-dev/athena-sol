"use client"
import React, { useRef, useEffect } from "react";
import useScrollTriggeredCountUp from "./useScrollTriggeredCountUp";
import "./Counter.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function Counter() {
  const ref = useRef(null);
  const employees = useScrollTriggeredCountUp(ref, 7); // 0 to 100 count-up
  const experience = useScrollTriggeredCountUp(ref, 170); // 0 to 100 count-up
  const offices = useScrollTriggeredCountUp(ref, 200); // 0 to 100 count-up
  const projects = useScrollTriggeredCountUp(ref, 4); // 0 to 100 count-up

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

  const counterData = [
    { value: employees, label: "Years of Experience", delay: 200 },
    { value: experience, label: "Happy Clients", delay: 300 },
    { value: offices, label: "Employees", delay: 400 },
    { value: projects, label: "Offices Around the World", delay: 500 },
  ];

  return (
    <div className="main-container">
      <div className="counter">
        <div className="trust_Heading" data-aos="fade-up" data-aos-delay="100">
          <Heading counter={"Trust is Very Important"} />
          <p data-aos="fade-up" data-aos-delay="300">
            This highlights our skills, experience, and quality of work,
            demonstrating our commitment to excellence.
          </p>
        </div>
        <hr data-aos="fade-up" data-aos-delay="400" />
        <div className="trust-counting">
          {counterData.map((item, index) => (
            <div 
              key={index}
              className="heading" 
              data-aos="zoom-in" 
              data-aos-delay={item.delay}
              data-aos-duration="600"
            >
              <div className="span" ref={ref}>
                {item.value}+
              </div>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Counter;
