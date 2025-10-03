"use client"
import React, { Component, useState } from "react";
import "./webdevSlider.scss";

const industriesData = [
  {
    title: "Efficient Process",
    logo: "/webdevelopmet/Development-process.png",
    description:
      "Our streamlined development approach ensures we deliver high-quality, custom web solutions on time and within budget. We efficiently manage the entire software development lifecycle to optimize costs and productivity.",
  },
  {
    title: "Flexible Solutions",
    logo: "/webdevelopmet/Fixed-Solutions.png",
    description:
      "Leverage our extensive experience in full-stack development across multiple platforms and languages. We design and build highly customized digital solutions with advanced features. We can adapt flexibly to your unique organizational needs and constantly changing technology demands.",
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
      "Skyrocket business growth by leveraging data-driven digital solutions crafted specifically to meet changing needs. Gain real-time insights and a competitive edge through applications engineered to increase revenue, streamline workflows, and expand your business.",
  },

];

export default class SimpleSlider extends Component {
  render() {
    return (
      <div className="SimpleSlider-container">
        <div className="Simple-Slider">
          <h2 className="title3">Our Custom Web Development Features</h2>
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
      </div>
    );
  }
}


