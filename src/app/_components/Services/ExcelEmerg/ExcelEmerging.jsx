"use client";
import React, { useEffect, useState } from "react";
import "../ExcelEmerg/ExcelEmerging.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

function ExcelEmerging() {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 600,
      offset: 50,
      easing: "ease-out",
      once: true,
      mirror: false,
    });

    // Slower auto-rotate for better performance
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 6000); // Increased from 4s to 6s

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: "🚀",
      title: "AI-Powered Innovation",
      description: "Leverage cutting-edge artificial intelligence to automate processes",
      color: "#4F46E5"
    },
    {
      icon: "⚡",
      title: "Rapid Development",
      description: "Accelerated delivery with agile methodologies and modern frameworks",
      color: "#059669"
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "Bank-level security protocols ensuring your data remains protected",
      color: "#DC2626"
    },
    {
      icon: "📈",
      title: "Scalable Solutions",
      description: "Future-proof architecture that grows with your business",
      color: "#7C2D12"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Delivered", icon: "📊" },
    { number: "98%", label: "Client Satisfaction", icon: "⭐" },
    { number: "24/7", label: "Support Available", icon: "🛠️" },
    { number: "50+", label: "Expert Developers", icon: "👥" }
  ];

  return (
    <div className="ai_development-container">
      <div className="ai-development-content">
        
        {/* Main Hero Section */}
        <div className="hero-section">
          <div className="hero-text" data-aos="fade-right" data-aos-delay="100">
            <div className="hero-badge" data-aos="fade-up" data-aos-delay="50">
              <span className="badge-icon">✨</span>
              <span>Trusted Technology Partner</span>
            </div>
            
            <h1 data-aos="fade-up" data-aos-delay="150">
              Elevate Your Business with 
              <span className="gradient-text"> Cutting-Edge</span>
              <br />Tech Solutions
            </h1>
            
            <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
              Transform your business landscape with our comprehensive technology solutions. 
              From AI integration to seamless automation, we deliver innovation that drives 
              sustainable growth and competitive advantage.
            </p>

            <div className="hero-features" data-aos="fade-up" data-aos-delay="250">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`feature-item ${activeFeature === index ? 'active' : ''}`}
                  onClick={() => setActiveFeature(index)}
                  style={{ '--feature-color': feature.color }}
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-actions" data-aos="fade-up" data-aos-delay="300">
              <Link href="/contact" className="primary-cta">
                <button className="cta-button primary">
                  <span>Start Your Transformation</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </Link>
              
              <button className="cta-button secondary" data-aos="fade-up" data-aos-delay="350">
                <span>View Our Work</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 12L16 12M16 12L12 8M16 12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
            <div className="visual-container">
              <div className="main-image">
                <img src="/ia-new/cutting.png" alt="Cutting-edge technology solutions" />
                <div className="image-overlay"></div>
              </div>
              
              {/* Simplified Floating Elements */}
              <div className="floating-element element-1" data-aos="zoom-in" data-aos-delay="400">
                <div className="element-content">
                  <span className="element-icon">🤖</span>
                  <span className="element-text">AI Integration</span>
                </div>
              </div>
              
              <div className="floating-element element-2" data-aos="zoom-in" data-aos-delay="500">
                <div className="element-content">
                  <span className="element-icon">⚡</span>
                  <span className="element-text">Fast Delivery</span>
                </div>
              </div>
              
              <div className="floating-element element-3" data-aos="zoom-in" data-aos-delay="600">
                <div className="element-content">
                  <span className="element-icon">🔧</span>
                  <span className="element-text">Custom Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section" data-aos="fade-up" data-aos-delay="400">
          <div className="stats-container">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-item"
                data-aos="fade-up" 
                data-aos-delay={450 + (index * 50)}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Value Proposition */}
        <div className="value-proposition" data-aos="fade-up" data-aos-delay="500">
          <div className="value-content">
            <h3>Why Choose Athena Sols?</h3>
            <div className="value-grid">
              <div className="value-item" data-aos="fade-up" data-aos-delay="550">
                <div className="value-icon">🎯</div>
                <h4>Tailored Approach</h4>
                <p>Every solution is customized to your specific business needs and objectives</p>
              </div>
              <div className="value-item" data-aos="fade-up" data-aos-delay="600">
                <div className="value-icon">🔄</div>
                <h4>End-to-End Service</h4>
                <p>From concept to deployment and ongoing support, we handle everything</p>
              </div>
              <div className="value-item" data-aos="fade-up" data-aos-delay="650">
                <div className="value-icon">🌟</div>
                <h4>Proven Excellence</h4>
                <p>Track record of successful implementations across diverse industries</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ExcelEmerging;
