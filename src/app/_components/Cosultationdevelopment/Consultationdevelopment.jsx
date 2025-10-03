"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./consultationdevelopment.scss";

const Consultationdevelopment = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="main_development_consult">
      <div className="devlopment-headings">
        <div className="development-text" data-aos="fade-down">
          <h1>Consultation and Training</h1>
          <p>
            Unlock your business&#39;s full potential with our Consultation and
            Training Services. Tailored solutions designed to boost efficiency,
            streamline processes, and drive growth.
          </p>
          <Link href="/contact">
            <button className="development_btn">Let&#39;s Connect</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Consultationdevelopment;
