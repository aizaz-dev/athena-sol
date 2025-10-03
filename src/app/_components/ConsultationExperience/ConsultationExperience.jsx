"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./consultationexperience.scss";

const ConsultationExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"Our Consultation and Training Services"} />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web-design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Digital Strategy Consultation</h3>
              <p>
                Helping businesses develop effective digital strategies that
                align with their goals and objectives. This includes market
                analysis, technology assessment, and roadmap development.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/webdevelopmet/responsive.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Technology Implementation Training</h3>
              <p>
                Providing hands-on training for implementing various
                technologies, including web development frameworks, content
                management systems, and e-commerce platforms.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/cms.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Website Design Consultation</h3>
              <p>
                Guiding businesses in conceptualizing their website&#39;s overall
                design, layout, navigation, and look & feel. This includes
                wireframing, prototyping, and visual design consultation.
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
              <h3>Website Development Training</h3>
              <p>
                Offering training on coding the front-end and back-end of
                websites using languages like HTML, CSS, JavaScript, PHP, and
                Python with top-of-the-line development frameworks.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/api.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>CMS Development Training</h3>
              <p>
                Training on building websites using Content Management platforms
                like WordPress, Wix, Shopify, Joomla, and Drupal, enabling
                non-technical users to manage content effectively.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>E-Commerce Development Training</h3>
              <p>
                Providing training on incorporating essential e-commerce
                functionalities, including online shopping carts, secure payment
                gateways, and inventory management systems, to empower
                successful online businesses.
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
              <h3>API & Database Integration Training</h3>
              <p>
                Offering guidance on connecting websites to external APIs and
                databases for data fetching and storage. This includes training
                on user authentication/authorization APIs.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/api.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Web App Development Training</h3>
              <p>
                Training on leveraging full-stack frameworks such as Laravel,
                Django, and Ruby on Rails to proficiently code intricate,
                data-centric web applications with precision and efficiency.
              </p>
            </div>
          </div>
          {/* <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>E-Commerce Development Training</h3>
              <p>
              Providing training on incorporating essential e-commerce functionalities, including online shopping carts, secure payment gateways, and inventory management systems, to empower successful online businesses.
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ConsultationExperience;
