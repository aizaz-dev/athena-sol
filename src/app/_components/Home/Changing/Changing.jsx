"use client";
import React, { useEffect } from "react";
import "../Changing/Changing.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

function Changing() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  const dataBox = [
    {
      id: 1,
      img: "/icons_svg/web.svg",
      name: "Web Development",
      alt: "Web Development Icon",
      link: "/services/web-development",
    },
    {
      id: 2,
      img: "/icons_svg/chatbot-ai.svg",
      name: "Chatbot Development",
      alt: "Chatbot",
      link: "/services/customized-ai-chatbot-development",
    },
    {
      id: 3,
      img: "/icons_svg/service-icon-5.svg",
      name: "Custom Software Development",
      alt: "Custom Software Development Icon",
      link: "/services/custom-software-development",
    },
    {
      id: 4,
      img: "/icons_svg/service-icon-4.svg",
      name: "Browser Extension Development",
      alt: "Browser Extension Development Icon",
      link: "/services/browser-extension-development",
    },
    {
      id: 5,
      img: "/icons_svg/service-icon-2.svg",
      name: "Chromium-Based Browser Development",
      alt: "Chromium-Based Browser Development Icon",
      link: "/services/chromium-based-browser-development",
    },
    {
      id: 6,
      img: "/icons_svg/service-icon-6.svg",
      name: "Consultation and Training",
      alt: "Consultation and Training Icon",
      link: "/services/consultation-and-training",
    },
  ];

  return (
    <section className="modern-changing-section">
      {/* Background Elements */}
      <div className="bg-elements">
        <div className="bg-grid"></div>
        <div className="bg-glow"></div>
      </div>

      <div className="container">
        {/* Main Content */}
        <div className="content-wrapper">
          <div className="main-content" data-aos="fade-up" data-aos-delay="200">
            <h1 className="main-heading">
              <span className="pre-title">Digital Solutions</span>
              Empower Your Future with 
              <span className="accent-text">Athena Sols</span>
            </h1>
            <p className="description">
              From intelligent chatbots to custom software solutions, we deliver 
              cutting-edge technology that transforms your business and drives growth.
            </p>
            <Link href="/contact" className="cta-button">
              Get Started Today
            </Link>
          </div>

          {/* Interactive Services Showcase */}
          <div className="services-showcase" data-aos="fade-up" data-aos-delay="400">
            <div className="showcase-grid">
              {dataBox.map((item, index) => (
                <Link 
                  key={item.id} 
                  href={item.link} 
                  className={`service-item item-${index + 1}`}
                  data-aos="fade-up" 
                  data-aos-delay={500 + (index * 100)}
                >
                  <div className="item-icon">
                    <img src={item.img} alt={item.alt} />
                  </div>
                  <span className="item-label">{item.name}</span>
                  <div className="item-bg"></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Changing;
