"use client"
import React, { Component, useState } from "react";
import "./consultationslider.scss";

const industriesData = [
    {
      title: "Efficient Process",
      logo: "/webdevelopmet/Development-process.png",
      description:
        "Our streamlined consultation and training approach ensures we deliver high-quality, custom solutions on time and within budget. We efficiently manage the entire training and consultation lifecycle to optimize costs and productivity.",
    },
    {
      title: "Flexible Solutions",
      logo: "/webdevelopmet/Fixed-Solutions.png",
      description:
        "Leverage our extensive experience in full-stack development and digital strategies across multiple platforms and languages. We design and provide highly customized solutions with advanced features, adapting flexibly to your unique organizational needs and evolving technology demands.",
    },
    {
      title: "Maximize ROI",
      logo: "/webdevelopmet/Maximize-ROI.png",
      description:
        "Enjoy significant long-term savings with custom solutions designed by our experts to streamline operations and boost efficiency. This maximizes your return on investment through optimized processes and reduced total cost of ownership.",
    },
    {
      title: "Accelerate Growth",
      logo: "/webdevelopmet/Accelerate-Growth.png",
      description:
        "Skyrocket business growth by leveraging data-driven digital solutions crafted specifically to meet changing needs. Gain real-time insights and a competitive edge through strategies and training engineered to increase revenue, streamline workflows, and expand your business.",
    },
  
  ];


const ConsultationSlider = () => {
  return (
    <div className="SimpleSlider-container">
    <div className="Simple-Slider">
      <h2 className="title3">Our Consultation and Training Features</h2>
      <div className="ai_experince-boxes_ind">
        {industriesData.map((industry) => (
          <div className="ai_experince_card_ind" key={industry.title}>
            <div className="ai-card-img_ind">
              <img className="img_ind" src={industry.logo} alt="" />
            </div>
            <div className="ai-card-text_ind">
              <h3 className="h3_ind">{industry.title}</h3>
              <p>
                {industry.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>  )
}

export default ConsultationSlider