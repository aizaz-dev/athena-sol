"use client"
import React, { useState, useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./customeprocess.scss";
const CustomProcess = () => {
    useEffect(() => {
        AOS.init({
          duration: 1000,
          offset: 200,
        });
      }, []);

      const Hiringdata = [
        {
          id: 1,
          img: "/cutomdev/Planning.svg",
          cardText: "Planning and Requirements Gathering",
          para: "The custom software development process begins with an initial consultation to understand the client’s business goals, followed by requirement analysis to define software features. The project scope is outlined, and a feasibility study ensures project viability.",
          step: "Step 1",
          isExpanded: false,
        },
    
        {
          id: 2,
          img: "/cutomdev/Design.svg",
          cardText: "Design and Prototyping",
          para: "Architects create high-level system architecture in the design phase, detailing component interactions. Detailed design documents specify technical aspects, while prototypes visually validate user interface and functionality with stakeholders.",
          step: "Step 2",
          isExpanded: false,
        },
        {
          id: 3,
          img: "/webdevelopmet/Development-and-Testing.svg",
          cardText: "Development and Testing",
          para: "In the development phase, developers create code following design specs and best practices. Rigorous unit and integration testing assure functionality. QA performs comprehensive testing, and bugs are promptly addressed and fixed.",
          step: "Step 3",
          isExpanded: false,
        },
        {
          id: 4,
          img: "/cutomdev/Deployment.svg",
          cardText: "Deployment and Maintenance",
          para: "After development, the software is deployed for users. Continuous monitoring ensures performance and security, with dedicated support teams addressing queries. Regular maintenance and updates are conducted to align with evolving business needs.",
          step: "Step 4",
          isExpanded: false,
        },
      ];
    

  return (
    <div className="development-process-main">
    <div className="deveolpment-process">
      <Heading deve={"The Custom Software Development Process"} />
      <div className="deveolpment-grid">
        {Hiringdata.map((data) => (
          <div key={data.id} className="deveolpment-box" data-aos="fade-down">
            <img className="img_custom_im" src={data.img} alt="" />
            <span>{data.step}</span>
            <h2>{data.cardText}</h2>
            <p>
              {data.para}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default CustomProcess