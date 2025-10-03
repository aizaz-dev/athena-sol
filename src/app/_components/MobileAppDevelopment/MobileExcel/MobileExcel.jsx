"use client";
import React, { useEffect } from "react";
import "./MobileExcel.scss";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

const MobileExcel = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_deveolpment-container">
      <div className="ai-deveolpment-items">
        <div className="ai-deveolpment-text">
          <div className="ai_para" data-aos="fade-up">
            <h2>Premier mobile app solutions, your top choice</h2>
            <p>
            Athena Sols, a top-tier mobile app development company,
              delivers cutting-edge custom solutions. We help ambitious
              businesses to build scalable, user-focused apps that succeed. Our
              unmatched custom iOS and custom android app development services
              and focus on exceptional experiences make us the premier choice to
              bring your vision to life. Our app development team collaborates
              to create custom features, streamline processes for a better user
              experience, analyze usage patterns for mobile optimization, and
              deliver actionable insights to refine your mobile strategy. Mobile
              application services help unlock your brand’s full potential and
              deliver innovative solutions to gain a competitive edge in today’s
              digital landscape.
            </p>
            <Link href="/contact">
              <button>Schedule a Demo</button>
            </Link>
          </div>
          <div className="ai-deveolpment-img" data-aos="fade-down">
            <img src="/MobileAppDev/009809.png" alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileExcel;
