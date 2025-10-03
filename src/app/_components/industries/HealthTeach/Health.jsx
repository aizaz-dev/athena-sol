"use client"
import React, { useEffect } from "react";
import "../HealthTeach/Health.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

function Health() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);

  return (
    <div className="main_Health">
      <div className="Health-headings">
        <div className="Health-text" data-aos="fade-up">
          <h1>Technology Solutions for Health Tech</h1>
          <p>
            Explore our comprehensive software solutions tailored for the
            healthcare industry. Our cutting-edge technology enhances patient
            care by predicting treatment responses and analyzing extensive
            medical data.
          </p>
          <Link href="/contact">
          <button className="Health_btn">Connect Now</button>
          
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Health;
