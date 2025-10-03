"use client";
import React, { useState, useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./chromiumprocess.scss";


const ChromiumProcess = () => {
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
          para: "We conduct a thorough needs analysis and requirements gathering process to understand your business goals, target users, functionality needs, and technical requirements for the Chromium-based browser.",
          step: "Step 1",
          isExpanded: false,
        },
    
        {
          id: 2,
          img: "/webdevelopmet/Design-Prototyping.svg",
          cardText: "Design & Prototyping",
          para: "Our UX and UI experts will create user-friendly, responsive browser prototypes based on the agreed-upon specifications to ensure they meet your needs before development begins.",
          step: "Step 2",
          isExpanded: false,
        },
        {
          id: 3,
          img: "/webdevelopmet/Development-and-Testing.svg",
          cardText: "Development & Testing",
          para: "Our skilled developers will then code, test, and debug the custom browser according to the agreed specifications, timelines, and quality standards to deliver a polished, bug-free product.",
          step: "Step 3",
          isExpanded: false,
        },
        {
          id: 4,
          img: "/webdevelopmet/Launch-Maintenance.svg",
          cardText: "Launch & Maintenance",
          para: "Once launched, we provide ongoing support, maintenance, updates, and enhancements as needed to ensure your Chromium-based browser continues performing optimally as your business evolves.",
          step: "Step 4",
          isExpanded: false,
        },
      ];
  return (
    <div className="development-process-main">
      <div className="deveolpment-process">
        <Heading deve={"Chromium-Based Browser Development Process"} />
        <div className="deveolpment-grid">
          {Hiringdata.map((data) => (
            <div key={data.id} className="deveolpment-box" data-aos="fade-down">
              <img className="img_chrom" src={data.img} alt="" />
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

export default ChromiumProcess