"use client"
import React, { useEffect } from "react";
import "../Developmentpro/DevelopmentProcess.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function DevelopmentProcess() {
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

  const processSteps = [
    {
      id: 1,
      step: "01",
      title: "Discovery & Planning",
      subtitle: "Understanding your vision",
      description: "We analyze your requirements, define project scope, and create a comprehensive roadmap tailored to your business objectives.",
      icon: "🔍",
      color: "#4F46E5",
      features: ["Requirement Analysis", "Project Roadmap", "Technology Stack"]
    },
    {
      id: 2,
      step: "02", 
      title: "Design & Development",
      subtitle: "Bringing ideas to life",
      description: "Our team creates intuitive designs and develops robust, scalable solutions using cutting-edge technologies and best practices.",
      icon: "⚡",
      color: "#059669",
      features: ["UI/UX Design", "Clean Code", "Responsive Development"]
    },
    {
      id: 3,
      step: "03",
      title: "Testing & Quality Assurance", 
      subtitle: "Ensuring excellence",
      description: "Comprehensive testing across devices and platforms to guarantee performance, security, and reliability of your solution.",
      icon: "🛡️",
      color: "#DC2626",
      features: ["Multi-device Testing", "Security Audits", "Performance Optimization"]
    },
    {
      id: 4,
      step: "04",
      title: "Deployment & Support",
      subtitle: "Launch and beyond",
      description: "Seamless deployment with ongoing maintenance and support to ensure long-term success and continuous improvement.",
      icon: "🚀",
      color: "#7C2D12",
      features: ["Smooth Deployment", "24/7 Support", "Regular Updates"]
    },
  ];

  return (
    <div className="development-process-main">
      <div className="development-process-container">
        <div className="process-header" data-aos="fade-up" data-aos-delay="200">
          <Heading deve={"AI Development Process"} />
          <p className="process-subtitle">
            Our proven 4-step methodology ensures successful project delivery from concept to completion
          </p>
        </div>

        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <div 
              key={step.id} 
              className="process-step"
              data-aos="fade-up" 
              data-aos-delay={300 + (index * 150)}
            >
              <div className="step-connector">
                <div className="step-number" style={{ backgroundColor: step.color }}>
                  {step.step}
                </div>
                {index < processSteps.length - 1 && <div className="connector-line"></div>}
              </div>
              
              <div className="step-content">
                <div className="step-icon" style={{ backgroundColor: `${step.color}15` }}>
                  <span style={{ color: step.color }}>{step.icon}</span>
                </div>
                
                <div className="step-info">
                  <h3>{step.title}</h3>
                  <h4>{step.subtitle}</h4>
                  <p>{step.description}</p>
                  
                  <div className="step-features">
                    {step.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag" style={{ borderColor: step.color }}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="process-cta" data-aos="fade-up" data-aos-delay="800">
          <div className="cta-content">
            <h3>Ready to Start Your Project?</h3>
            <p>Let&apos;s discuss how our proven process can bring your vision to life</p>
            <button className="cta-button">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DevelopmentProcess;
