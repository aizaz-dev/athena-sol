"use client";
import React, { useEffect } from "react";
import "./customdevelpment.scss";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

const CustomDevelopment = () => {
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

  return (
    <div className="main_development_soft">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-up" data-aos-delay="200">
          <h1 data-aos="fade-up" data-aos-delay="400">
            Custom Software Development
          </h1>
          <p data-aos="fade-up" data-aos-delay="600">
            Unlock your business&apos;s full potential with our Custom Software
            Development Services. We deliver tailored solutions designed to
            enhance efficiency, streamline processes, and drive growth.
          </p>
          <Link href="/contact">
            <button className="development_btn" data-aos="fade-up" data-aos-delay="800">
              Let&apos;s Connect
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomDevelopment;
