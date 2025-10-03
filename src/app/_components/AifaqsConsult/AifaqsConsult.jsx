"use client"
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./aifaqsconsult.scss";

const data = [
  {
    id: 1,
    title: "What type of services does Athena Sols offer?",
    des: "Athena Sols provides a comprehensive range of services to meet your business needs. Our offerings include Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development. From crafting dynamic websites to developing tailored software solutions, we deliver innovative services to propel your business forward in the digital age.",
  },
  {
    id: 2,
    title: "What is included in Athena Sols' Consultation and Training services?",
    des: "Athena Sols' Consultation and Training services encompass a wide range of offerings including Digital Strategy Consultation, Technology Implementation Training, Website Design Consultation, Website Development Training, CMS Development Training, E-Commerce Development Training, API & Database Integration Training, and Web App Development Training. These services are designed to empower businesses with the knowledge and skills they need to succeed in the digital age.",
  },
  {
    id: 3,
    title: "Why should I choose Athena Sols for Consultation and Training?",
    des: "Athena Sols stands out as a top choice for Consultation and Training due to our extensive experience, global presence, and people-driven approach. Our team of experts delivers tailored solutions designed to meet your specific business needs, ensuring that you gain the skills and knowledge necessary to thrive in the digital landscape.",
  },
  {
    id: 4,
    title: "How does Athena Sols ensure the quality of its Consultation and Training services?",
    des: "Athena Sols ensures the quality of its Consultation and Training services through a streamlined approach that includes thorough planning and requirements gathering, expert design and prototyping, rigorous development and testing, and ongoing support and maintenance. This process guarantees that our services are aligned with your business goals and deliver the desired outcomes.",
  },
  {
    id: 5,
    title: "What are the benefits of choosing Athena Sols' Consultation and Training services?",
    des: "Choosing Athena Sols' Consultation and Training services offers numerous benefits including efficient processes, flexible solutions, maximized ROI, and accelerated business growth. Our tailored solutions are designed to streamline operations, boost efficiency, and provide your business with a competitive edge.",
  },
];


const AifaqsConsult = () => {
    const [selected, setSelected] = useState(null);

    const toggle = (i) => {
      if (selected === i) {
        return setSelected(null);
      }
      setSelected(i);
    };
  return (
    <div>
      <Head>
        <title>Frequently Asked Questions | Athena Sols</title>
        <meta
          name="description"
          content="Find answers to frequently asked questions about Athena Sols' services, post-development support, choosing the right Chatbot development company, and more."
        />
        <meta
          name="keywords"
          content="FAQ, Athena Sols, Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Post-Development Support, Technology Partner"
        />
      </Head>
      <div className="main-ai-faqs-1">
        <div className="main_ai_Faqs">
          <Heading faq="Frequently Asked Questions" />
          <div className="AiFaqs_wrapper">
            <div className="data">
              {data.map((item, i) => (
                <div key={item.id}>
                  <div className="item" onClick={() => toggle(i)}>
                    <h2>{item.title}</h2>
                    <span>{selected === i ? "-" : "+"}</span>
                  </div>
                  <div className={selected === i ? "show" : "content"}>
                    <p className=" text-black">{item.des}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AifaqsConsult