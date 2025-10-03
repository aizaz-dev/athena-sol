"use client";
import React, { useState, useEffect } from "react";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./FigmatoProcess.scss";

const FigmatoProcess = () => {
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
      cardText: "Consultation & Analysis",
      para: "We start by understanding your Figma designs and project goals, analyzing the requirements to create a roadmap for transforming them into a responsive Next.js application.",
      step: "Step 1",
      isExpanded: false,
    },
    {
      id: 2,
      img: "/webdevelopmet/Design-Prototyping.svg",
      cardText: "Design Adaptation",
      para: "Our team ensures your Figma designs are adapted perfectly for Next.js development, maintaining design fidelity while preparing the assets and structure for implementation.",
      step: "Step 2",
      isExpanded: false,
    },
    {
      id: 3,
      img: "/webdevelopmet/Development-and-Testing.svg",
      cardText: "Development & Integration",
      para: "We develop the application using Next.js, ensuring seamless functionality and integrating necessary features while maintaining high performance and scalability.",
      step: "Step 3",
      isExpanded: false,
    },
    {
      id: 4,
      img: "/webdevelopmet/Launch-Maintenance.svg",
      cardText: "Testing & Launch",
      para: "Once development is complete, we rigorously test the application for bugs and performance issues before launching it. Post-launch, we provide support to ensure smooth operation.",
      step: "Step 4",
      isExpanded: false,
    },
  ];

  return (
    <div className="development-process-main">
      <div className="deveolpment-process">
        <Heading deve={"Figma to Next.js Development Process"} />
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

export default FigmatoProcess;
