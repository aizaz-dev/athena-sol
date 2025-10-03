"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./FigamtonextExcel.scss";

const FigamtonextExcel = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_deveolpment-container">
      <div className="ai-deveolpment-items">
        <div className="ai-deveolpment-text">
          <div className="ai_para" data-aos="fade-up">
            <h2>Elevate Your Designs With Our Figma to Next.js Services</h2>
            <p>
              At Athena Sols, we specialize in transforming your Figma designs
              into fully functional Next.js web applications. Our team of
              skilled developers ensures pixel-perfect implementation,
              optimizing every aspect of your design for performance,
              scalability, and responsiveness. Whether you need a sleek
              portfolio site, a complex web app, or an interactive UI, our Figma
              to Next.js conversion service delivers solutions tailored to your
              needs. As experts in design-to-code workflows, we ensure that your
              vision comes to life exactly as intended, with seamless
              transitions from design to development. Let us handle the
              technical details while you focus on crafting stunning user
              experiences.
            </p>
            <Link href="/contact">
              <button>Schedule a Demo</button>
            </Link>
          </div>
          <div className="ai-deveolpment-img" data-aos="fade-down">
            <img src="/ia-new/custom.svg" alt="Figma to Next.js Illustration" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FigamtonextExcel;
