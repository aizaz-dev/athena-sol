"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./consultationexcel.scss";

const ConsultationExcel = () => {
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
              Revolutionize Your Business With Our Consultation and Training
              Services
            </h2>
            <p>
              Athena Sols is a leading provider of Consultation and Training
              services, designed to empower businesses with the knowledge and
              skills they need to succeed in the digital age. Our team of
              experts uses a comprehensive approach to deliver customized
              training and consulting solutions tailored to your specific
              business needs. We focus on precisely defined requirements for
              each client, ensuring that our consultation and training services
              are aligned with your business goals. With a growing global
              presence, Athena Sols is dedicated to helping organizations
              enhance their capabilities, streamline processes, and achieve
              sustainable growth. We offer a full range of consultation and
              training services, including digital transformation strategies,
              technology implementation, and skills development programs to meet
              the specific requirements of our clients.
            </p>
            <Link href="/contact">
              <button>Schedule a Demo</button>
            </Link>
          </div>
          <div className="ai-deveolpment-img" data-aos="fade-down">
            <img src="/webdevelopmet/consultation01.png" alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationExcel;
