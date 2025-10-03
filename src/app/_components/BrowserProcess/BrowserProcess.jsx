"use client";
import React, { useState, useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./borwserprocess.scss";

const BrowserProcess = () => {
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
          cardText: "Consultation & Planning",
          para: "We conduct a thorough needs analysis and requirements gathering process to understand your business goals, target users, functionality needs, and technical requirements for the browser extension.",
          step: "Step 1",
          isExpanded: false,
        },
    
        {
          id: 2,
          img: "/webdevelopmet/Design-Prototyping.svg",
          cardText: "Design & Prototyping",
          para: "Our UX and UI experts create user-friendly, responsive prototypes based on the agreed-upon specifications. This ensures the design meets your needs and expectations before development begins.",
          step: "Step 2",
          isExpanded: false,
        },
        {
          id: 3,
          img: "/webdevelopmet/Development-and-Testing.svg",
          cardText: "Development & Testing",
          para: "Our skilled developers code, test, and debug the custom browser extension according to the agreed specifications, timelines, and quality standards. We ensure a polished, bug-free product ready for deployment.",
          step: "Step 3",
          isExpanded: false,
        },
        {
          id: 4,
          img: "/webdevelopmet/Launch-Maintenance.svg",
          cardText: "Launch & Maintenance",
          para: "Once launched, we provide ongoing support, maintenance, updates, and enhancements as needed to ensure your browser extension continues to perform optimally as your business and technology landscape evolve.",
          step: "Step 4",
          isExpanded: false,
        },
      ];
  return (
    <div className="development-process-main">
      <div className="deveolpment-process">
        <Heading deve={"Browser Extension Development Process"} />
        <div className="deveolpment-grid">
          {Hiringdata.map((data) => (
            <div key={data.id} className="deveolpment-box" data-aos="fade-down">
              <img className="img_exten" src={data.img} alt="" />
              <span>{data.step}</span>
              <h2>{data.cardText}</h2>
              <p>{data.para}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BrowserProcess