"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./wevdevExperience.scss";

const WebdevExperience = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"Our Custom Web Development Services"} />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web-design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Website Design</h3>
              <p>
                We conceptualize the overall design, layout, navigation, and
                look & feel of your website. Our services include wireframing,
                prototyping, and visual design to create an engaging and
                user-friendly experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/webdevelopmet/responsive.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Website Development</h3>
              <p>
                We code both the front-end and back-end of your website using
                languages such as HTML, CSS, JavaScript, PHP, and Python,
                utilizing top-of-the-line development frameworks for robust and
                scalable solutions.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/webdevelopmet/cms.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>CMS Development</h3>
              <p>
                We build websites using Content Management Systems (CMS) like
                WordPress, Wix, Shopify, Joomla, and Drupal, enabling
                non-technical users to easily manage and update their content.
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
              <h3>E-Commerce Development</h3>
              <p>
                We incorporate essential e-commerce functionalities, including
                online shopping carts, secure payment gateways, and inventory
                management systems, to empower your online business for success.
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
                We connect your website to external APIs and databases to fetch
                or store data efficiently. This includes user authentication and
                authorization APIs, ensuring secure and seamless data
                interactions
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/webdevelopmet/web.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Web App Development</h3>
              <p>
                We leverage full-stack frameworks such as Laravel, Django, and
                Ruby on Rails to code intricate, data-centric web applications
                with precision and efficiency, delivering high-performance
                solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebdevExperience;
