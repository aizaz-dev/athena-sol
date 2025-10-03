"use client"
import React, { useEffect, useState } from "react";

import "../../Services/AiExperince/AiExperince.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function AiExperince() {
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 600,
      offset: 50,
      easing: "ease-out",
      once: true,
      mirror: false,
    });

    // Auto-rotate featured service every 5 seconds
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % services.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      id: 1,
      icon: "/ai_experience/logo-1.svg",
      title: "AI Chatbot Development",
      subtitle: "Conversational Intelligence",
      description: "Transform customer interactions with intelligent chatbots that understand context and provide instant, accurate responses.",
      features: ["24/7 Customer Support", "Multi-language Processing", "Integration Ready"],
      color: "#4F46E5",
      stats: { projects: "150+", satisfaction: "98%" }
    },
    {
      id: 2,
      icon: "/ai_experience/logo-2.svg",
      title: "Web Development",
      subtitle: "Modern Digital Solutions",
      description: "Build lightning-fast, responsive web applications using cutting-edge technologies like React, Next.js, and TypeScript.",
      features: ["Mobile-First Design", "SEO Optimized", "Performance Focused"],
      color: "#059669",
      stats: { projects: "200+", satisfaction: "99%" }
    },
    {
      id: 3,
      icon: "/ai_experience/logo-3.svg",
      title: "Custom Software",
      subtitle: "Enterprise Solutions",
      description: "Develop scalable, secure enterprise software that streamlines operations and drives digital transformation.",
      features: ["Cloud Integration", "Security First", "Scalable Architecture"],
      color: "#DC2626",
      stats: { projects: "100+", satisfaction: "97%" }
    },
    {
      id: 4,
      icon: "/ai_experience/machine learning.svg",
      title: "Browser Extensions",
      subtitle: "Productivity Tools",
      description: "Create powerful browser extensions that enhance user workflows and boost productivity across all platforms.",
      features: ["Cross-Browser Support", "Real-time Sync", "Privacy Focused"],
      color: "#7C2D12",
      stats: { projects: "75+", satisfaction: "96%" }
    },
    {
      id: 5,
      icon: "/ai_experience/Computer-Vision.svg",
      title: "Tech Consultation",
      subtitle: "Strategic Guidance",
      description: "Get expert advice on technology strategy, architecture decisions, and digital transformation roadmaps.",
      features: ["Strategic Planning", "Technology Audit", "Team Training"],
      color: "#9333EA",
      stats: { projects: "300+", satisfaction: "99%" }
    },
    {
      id: 6,
      icon: "/ai_experience/Chat-Gpt-integration.svg",
      title: "Chromium Browsers",
      subtitle: "Custom Browser Solutions",
      description: "Build specialized Chromium-based browsers with unique features tailored to your business requirements.",
      features: ["Custom UI/UX", "Security Enhanced", "Brand Integration"],
      color: "#EA580C",
      stats: { projects: "25+", satisfaction: "98%" }
    }
  ];

  return (
    <div className="ai_experince-container">
      <div className="ai-experience">
        {/* Header Section */}
        <div className="experience-header" data-aos="fade-up" data-aos-delay="100">
          <div className="header-badge">
            <span className="badge-icon">🚀</span>
            <span>Enterprise Solutions</span>
          </div>
          <h2 className="main-heading">
            Experience the Future of
            <span className="gradient-text"> AI Development</span>
          </h2>
          <p className="header-description">
            Discover our comprehensive suite of AI-powered services designed to transform 
            your business operations and accelerate digital innovation.
          </p>
        </div>

        {/* Featured Service Showcase */}
        <div className="featured-showcase" data-aos="fade-up" data-aos-delay="200">
          <div className="showcase-content">
            <div className="featured-service">
              <div className="service-visual">
                <div 
                  className="service-icon"
                  style={{ '--service-color': services[activeCard].color }}
                >
                  <img src={services[activeCard].icon} alt={services[activeCard].title} />
                </div>
                <div className="floating-stats">
                  <div className="stat-item">
                    <span className="stat-number">{services[activeCard].stats.projects}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{services[activeCard].stats.satisfaction}</span>
                    <span className="stat-label">Satisfaction</span>
                  </div>
                </div>
              </div>
              
              <div className="service-details">
                <div className="service-category">{services[activeCard].subtitle}</div>
                <h3 className="service-title">{services[activeCard].title}</h3>
                <p className="service-description">{services[activeCard].description}</p>
                
                <div className="service-features">
                  {services[activeCard].features.map((feature, index) => (
                    <div key={index} className="feature-tag">
                      <span className="feature-icon">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="cta-button">
                  <span>Learn More</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Service Indicators */}
          <div className="service-indicators" data-aos="fade-up" data-aos-delay="300">
            <div className="indicators-container">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className={`indicator ${activeCard === index ? 'active' : ''}`}
                  onClick={() => setActiveCard(index)}
                  style={{ '--service-color': service.color }}
                >
                  <div className="indicator-icon">
                    <img src={service.icon} alt={service.title} />
                  </div>
                  <span className="indicator-label">{service.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="experience-cta" data-aos="fade-up" data-aos-delay="400">
          <div className="cta-content">
            <h4>Ready to Transform Your Business?</h4>
            <p>Let&apos;s discuss how our AI development services can accelerate your digital transformation journey.</p>
            <div className="cta-actions">
              <button className="primary-cta">
                <span>Start Your Project</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="secondary-cta">
                <span>View Portfolio</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 12L16 12M16 12L12 8M16 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AiExperince;
