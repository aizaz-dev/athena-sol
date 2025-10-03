"use client";
import "./FigmatoSlider.scss";
import React from "react";

const industriesData = [
  {
    title: "Pixel-Perfect Designs",
    logo: "/webdevelopmet/Development-process.png",
    description:
      "Transform your Figma designs into flawless, pixel-perfect Next.js applications. Our expert developers ensure every detail is accurately translated to deliver a stunning user interface.",
  },
  {
    title: "Optimized Performance",
    logo: "/webdevelopmet/Fixed-Solutions.png",
    description:
      "Experience lightning-fast load times and enhanced performance with Next.js. Our team focuses on creating highly optimized applications for the best user experience.",
  },
  {
    title: "Scalable Solutions",
    logo: "/webdevelopmet/Maximize-ROI.png",
    description:
      "Develop scalable applications that grow with your business. We build robust Next.js applications that can handle increasing traffic and data without compromising performance.",
  },
  {
    title: "Responsive Across Devices",
    logo: "/webdevelopmet/Accelerate-Growth.png",
    description:
      "Ensure your application looks great on every device. We create responsive designs that adapt seamlessly to desktops, tablets, and mobile screens.",
  },
];

const FigmatoSlider = () => {
  return (
    <div className="SimpleSlider-container">
      <div className="Simple-Slider">
        <h2 className="title3">
          Transform Figma Designs to Next.js Excellence
        </h2>
        <div className="ai_experince-boxes_ind">
          {industriesData.map((industry) => (
            <div className="ai_experince_card_ind" key={industry.title}>
              <div className="ai-card-img_ind">
                <img
                  className="img_ind"
                  src={industry.logo}
                  alt={`Icon representing ${industry.title}`}
                />
              </div>
              <div className="ai-card-text_ind">
                <h3 className="h3_ind">{industry.title}</h3>
                <p>{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FigmatoSlider;
