"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Webdevelopmentdev.scss";

const Webdevelopmentdev = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="main_development_web">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-down">
          <h1>Web Development Services</h1>
          <p>
            Explore limitless possibilities with our Web Development services.
            Our web solutions are designed to drive innovation, efficiency, and
            success in your business endeavors..
          </p>
          <Link href="/contact">
            <button className="development_btn">Let&#39;s Connect</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Webdevelopmentdev;
