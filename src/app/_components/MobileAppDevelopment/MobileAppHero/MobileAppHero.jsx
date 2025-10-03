"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./mobileapphero.scss";

const MobileAppHero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="main_development_chat">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-down">
          <h1>Custom Mobile App Development</h1>
          <p>
            Turn your business ideas into compelling, user-focused apps with our
            top-tier Mobile App Developer Services.
          </p>
          <Link href="/contact">
            <button className="development_btn">Let&#x27;s Connect</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileAppHero;
