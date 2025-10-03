"use client";
import React, { useState, useEffect } from "react";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./MobileAppProcess.scss";
const MobileAppProcess = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);

  const Hiringdata = [
    {
      id: 1,
      img: "/webdevelopmet/Consultation-Planning.svg",
      cardText: "Requirement Gathering",
      para: "In the first step, gather system requirements. Collaborate with the client to collect data, including app purpose, audience, features, and platform preferences.",
      step: "Step 1",
      isExpanded: false,
    },

    {
      id: 2,
      img: "/webdevelopmet/Design-Prototyping.svg",
      cardText: "Design and Development",
      para: "After getting requirements, we form a thorough app development plan, crafting prototypes and UI/UX designs. We then code apps using suitable frameworks, prioritizing clean, modular code.",
      step: "Step 2",
      isExpanded: false,
    },
    {
      id: 3,
      img: "/webdevelopmet/Development-and-Testing.svg",
      cardText: "Testing and Implementation",
      para: "Post-deployment, we prioritize ongoing app maintenance, security, and quality assurance, conducting comprehensive tests and aiding in store listings for user engagement.",
      step: "Step 3",
      isExpanded: false,
    },
    {
      id: 4,
      img: "/webdevelopmet/Launch-Maintenance.svg",
      cardText: "Maintenance and Updates",
      para: "Post-deployment, our commitment endures. We prioritize app maintenance, keeping it secure and compatible with new OS versions. We guarantee long-term functionality and relevance.",
      step: "Step 4",
      isExpanded: false,
    },
  ];
  return (
    <div className="development-process-main">
      <div className="deveolpment-process">
        <Heading deve={"Mobile App Development Service Process"} />
        <div className="deveolpment-grid">
          {Hiringdata.map((data) => (
            <div
              key={data.id}
              className="deveolpment-box_web"
              data-aos="fade-down"
            >
              <img className="img_web" src={data.img} alt="" />
              <span>{data.step}</span>
              <h2>{data.cardText}</h2>
              <p>{data.para}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileAppProcess;
