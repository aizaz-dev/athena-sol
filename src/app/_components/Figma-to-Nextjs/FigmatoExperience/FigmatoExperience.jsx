"use client";
import React, { useEffect } from "react";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./FigmatoExperience.scss";

const FigmatoExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"Our Figma to Next.js Expertise"} />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/AI-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Design to Code</h3>
              <p>
                Transform your Figma designs into functional Next.js code with
                pixel-perfect precision. Our team ensures every design detail is
                accurately translated into a seamless web experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-Design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Responsive Layouts</h3>
              <p>
                We build responsive layouts that adapt to any device, ensuring
                your designs look flawless on desktops, tablets, and mobile
                devices without compromising user experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Multi-language-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>SEO-Friendly Code</h3>
              <p>
                Enhance your web app&#39;s visibility with SEO-optimized code. We
                implement best practices to improve page speed, indexing, and
                overall search engine performance.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>E-Commerce Solutions</h3>
              <p>
                Seamlessly integrate e-commerce functionalities, including
                dynamic product listings, secure payment gateways, and cart
                management, tailored for your unique business needs.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Natural-Language.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>API Integration</h3>
              <p>
                Connect your web app to powerful third-party APIs for extended
                functionality, such as analytics, payment processing, or user
                authentication, ensuring a feature-rich experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom Web Apps</h3>
              <p>
                Build dynamic and interactive web applications with Next.js,
                leveraging its powerful SSR and SSG capabilities for
                fast-loading, high-performing solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FigmatoExperience;
