"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import "./chatbootdevelpoment.scss";

const Chatbotdevelopment = () => {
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
          <h1>Customized AI Chatbot Development Services</h1>
          <p>
            Boost customer engagement with our customized AI chatbot development
            services. Converse with customers anytime, anywhere through our AI
            Chatbots. 24/7 automated support at a fraction of the time and cost.
          </p>
          <Link href="/contact">
            <button className="development_btn">Talk to our Engineer</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Chatbotdevelopment;
