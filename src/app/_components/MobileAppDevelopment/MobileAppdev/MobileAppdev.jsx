"use client";
import React, { Component, useState } from "react";
import "./MobileAppdev.scss";

const industriesData = [
  {
    title: "User-friendly Interface",
    logo: "/webdevelopmet/Development-process.png",
    description:
      "Our apps are designed with the user in mind. With a user-friendly interface, our apps ensure a seamless experience. Users effortlessly locate desired content, making navigation swift and efficient, enhancing overall satisfaction and usability.",
  },
  {
    title: "Improve Stability",
    logo: "/webdevelopmet/Fixed-Solutions.png",
    description:
      "Our apps boast unwavering stability, guaranteeing a crash-free and freeze-free experience. They efficiently handle many users without slowing down and can accommodate a high volume of requests without compromising speed and responsiveness.",
  },
  {
    title: "Resilience",
    logo: "/webdevelopmet/Maximize-ROI.png",
    description:
      "Our app prioritizes user data security, employing advanced encryption, implementing multi-factor authentication, and a comprehensive security framework to thwart unauthorized access, ensuring the utmost protection for user-sensitive information.",
  },
  {
    title: "Socialization",
    logo: "/webdevelopmet/Accelerate-Growth.png",
    description:
      "Our app effortlessly links with popular social platforms. It allows users to log in with their social accounts, facilitating content sharing and fostering connections among users, enriching the overall community engagement.",
  },
];

export default class MobileAppdev extends Component {
  render() {
    return (
      <div className="SimpleSlider-container">
        <div className="Simple-Slider">
          <h2 className="title3">Mobile App Development Features</h2>
          <div className="ai_experince-boxes_ind">
            {industriesData.map((industry) => (
              <div className="ai_experince_card_ind" key={industry.title}>
                <div className="ai-card-img_ind">
                  <img className="img_ind" src={industry.logo} alt="" />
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
  }
}
