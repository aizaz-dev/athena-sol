"use client";
import React, { useEffect } from "react";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./MobileAppExperience.scss";

const MobileAppExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"Our Custom Mobile App Development Services"} />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/AI-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>App Development Consultation</h3>
              <p>
                Our mobile development and consulting focus on your app&#x27;s unique
                needs, providing data-backed insights for crafting your brand&#x27;s
                Android/iOS solution.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-Design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>App UI/UX Design</h3>
              <p>
                Improving user journeys drives Mobile App UI/UX Design. Our
                creative developers craft business-aligned, innovative designs
                that meet user expectations.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Multi-language-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Mobile App Development Service</h3>
              <p>
                Revitalize Mobile App Development with UI improvements, added
                functionality, and captivating features for premium results on
                schedule.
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
              <h3>Mobile App Testing & QA</h3>
              <p>
                Our Mobile Web App Development involves rigorous testing and QA
                to ensure usability, security, and functionality, addressing
                potential vulnerabilities.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Natural-Language.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom App Development</h3>
              <p>
                Custom mobile apps are tailored to client needs, ensuring unique
                business solutions, user experiences, and functionalities are
                met.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>APIs Development Services</h3>
              <p>
                Create secure, efficient APIs linking your mobile apps with
                third-party systems and data sources for seamless integration.  
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAppExperience;
