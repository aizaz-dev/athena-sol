"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./browserexperience.scss";

const BowerExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading
          ai_experince={"Our Custom Browser Extension Development Services"}
        />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web-design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Extension Design</h3>
              <p>
                Conceptualizing the browser extension&#39;s overall design, layout,
                navigation, and user interface. This includes wireframing,
                prototyping, and visual design.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/webdevelopmet/responsive.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Extension Development</h3>
              <p>
                Coding the extension using languages such as JavaScript, HTML,
                and CSS with top-of-the-line development frameworks to ensure
                seamless functionality and performance.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/cms.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Browser API Integration</h3>
              <p>
                Integrating browser-specific APIs to extend the functionality of
                your extension, allowing it to interact with web pages and other
                browser features effectively.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img src="/webdevelopmet/ecomrce.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom Features Development</h3>
              <p>
                Adding custom features tailored to your business needs, such as
                automated workflows, enhanced user interactions, and specialized
                data handling capabilities.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/api.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Security and Privacy Compliance</h3>
              <p>
                Ensuring that the browser extension adheres to the latest
                security and privacy standards, protecting user data and
                maintaining compliance with industry regulations.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Maintenance and Updates</h3>
              <p>
                Providing ongoing support and updates to ensure the browser
                extension remains compatible with the latest browser versions
                and continues to perform optimally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BowerExperience;
