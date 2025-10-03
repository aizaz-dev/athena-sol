"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./FigmaNextjsBanner.scss";

const FigmaNextjsBanner = () => {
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
          <h1>Figma to Next.js Development</h1>
          <p>
            Transform your designs into high-performance web experiences. With
            our Figma to Next.js services, we seamlessly convert your creative
            visions into responsive, dynamic, and scalable web applications. Let
            us bring your designs to life with precision and speed.
          </p>
          <Link href="/contact">
            <button className="development_btn">Let&#39;s Connect</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FigmaNextjsBanner;
