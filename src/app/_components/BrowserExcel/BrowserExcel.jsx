"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./browserexcel.scss";

const BrowserExcel = () => {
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
            <h2>
              Revolutionize Your Business With Our Browser Extension Development
              Services
            </h2>
            <p>
              Athena Sols is a leading development company that provides custom
              browser extension development services. Our team of expert
              developers utilizes a comprehensive development process to design,
              create, deploy, and maintain customized browser extensions for
              specific users and organizations. Athena Sols focuses on precisely
              defined requirements for custom browser extension development,
              ensuring seamless integration and enhanced functionality. With a
              growing global presence, we are rapidly expanding our development
              services to meet the diverse needs of our clients. We offer a full
              range of browser extension development services, including
              responsive extension design, extension redesign, and comprehensive
              browser extension development to meet the specific requirements of
              our clients.
            </p>
            <Link href="/contact">
              <button>Schedule a Demo</button>
            </Link>
          </div>
          <div className="ai-deveolpment-img" data-aos="fade-down">
            <img src="/webdevelopmet/br-ext.png" alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowserExcel;
