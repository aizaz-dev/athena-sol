"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./chromiumdevelopment.scss";

const ChromiumDevelopment = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="main_development_chromium">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-down">
          <h1>Chromium-Based Browser Development</h1>
          <p>
            Unlock your business&#39;s full potential with our Custom Chromium-Based
            Browser Development Services. Tailored solutions designed to enhance
            browser performance, boost efficiency, streamline processes, and
            drive growth.
          </p>
          <Link href="/contact">
            <button className="development_btn">Let&#39;s Connect</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ChromiumDevelopment;
