"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./chromiumexperience.scss";

const ChromiumExperience = () => {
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
          ai_experince={"Our Chromium-Based Browser Development Services"}
        />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web-design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom Browser Design</h3>
              <p>
                Conceptualizing the browser&#39;s overall design, layout,
                navigation, and user interface. This includes wireframing,
                prototyping, and visual design to ensure a seamless user
                experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/webdevelopmet/responsive.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Browser Development</h3>
              <p>
                Coding the browser using languages and technologies such as C++,
                HTML, CSS, and JavaScript, utilizing top-of-the-line development
                frameworks to ensure robust performance and functionality
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/cms.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Extension Integration</h3>
              <p>
                Building and integrating custom extensions to enhance the
                browser&#39;s capabilities, providing additional features tailored
                to your business needs.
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
              <h3>Security Features</h3>
              <p>
                Incorporating essential security features, including secure
                browsing, data encryption, and privacy controls, to ensure a
                safe and secure user experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/api.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>API & Database Integration</h3>
              <p>
                Connecting the browser to external APIs and databases to fetch
                or store data. This includes user authentication/authorization
                APIs and other third-party services.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Custom Functionality Development</h3>
              <p>
                Leveraging advanced development frameworks to build intricate,
                data-centric functionalities into the browser, ensuring
                precision and efficiency in meeting your specific requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChromiumExperience;
