"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./customexperience.scss";

const CustomExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"Our Custom Software Development Services"} />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/cutomdev/enterprize.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Enterprise Applications</h3>
              <p>
                Designing and developing software solutions that cater to the
                specific needs of large organizations, enhancing their
                operational efficiency and workflow.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/cutomdev/saas.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>SaaS Applications</h3>
              <p>
                Developing feature-rich SaaS solutions that can be accessed
                remotely through the internet, offering subscription-based
                services to users.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/cutomdev/hippa.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>HIPAA Compliant Applications</h3>
              <p>
                Building software that complies with the Health Insurance
                Portability and Accountability Act (HIPAA), ensuring the
                security and privacy of medical data.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img src="/cutomdev/cv-servivce-4.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>E-Commerce Applications</h3>
              <p>
                Crafting tailored e-commerce platforms with features like online
                shopping carts, payment gateways, inventory management, and
                customer portals.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/cutomdev/third-pary.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Third-Party Applications</h3>
              <p>
                Integrating custom software solutions with third-party
                applications, systems, and APIs to enhance functionality and
                streamline processes.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/cutomdev/ERP.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom ERP Systems</h3>
              <p>
                Designing Enterprise Resource Planning systems that integrate
                and manage various business processes like finance, banking,
                inventory, HR, and more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomExperience;
