"use client"
import React, { useEffect } from "react";
import "../Development/Development.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

function Development() {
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
    <div className="main_development">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-up" data-aos-delay="200">
          <h1 data-aos="fade-up" data-aos-delay="400">
            Transformative Technology Solutions
          </h1>
          <p data-aos="fade-up" data-aos-delay="600">
            Discover the Power of Innovation with Athena Sols&apos; Development
            Services. Our solutions are crafted to drive efficiency, foster
            growth, and unlock new opportunities for your business.
          </p>
          <Link href="/contact">
            <button className="development_btn" data-aos="fade-up" data-aos-delay="800">
              Connect Today
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Development;
