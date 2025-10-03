"use client"
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./AifaqsChromium.scss"

const data = [
  {
    id: 1,
    title: "What type of services does Athena Sols offer?",
    des: "Athena Sols provides a comprehensive range of services to meet your business needs. Our offerings include Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development. From crafting dynamic websites to developing tailored software solutions, we deliver innovative services to propel your business forward in the digital age.",
  },
  {
    id: 2,
    title: "What services does Athena Sols offer under Chromium-Based Browser Development?",
    des: "Athena Sols offers a full range of custom Chromium-based browser development services, including custom browser design, coding and development, extension integration, security feature implementation, API & database integration, and custom functionality development. Our solutions are tailored to meet the specific needs of your business, ensuring seamless performance and enhanced capabilities.",
  },
  {
    id: 3,
    title: "How does Athena Sols approach Chromium-Based Browser Development?",
    des: "Athena Sols follows a structured process for Chromium-based browser development that includes consultation and planning, design and prototyping, development and testing, and launch and maintenance. This approach ensures that the custom browser solutions we create are perfectly aligned with your business goals and technical requirements.",
  },
  {
    id: 4,
    title: "What are the benefits of choosing Athena Sols for Chromium-Based Browser Development?",
    des: "Choosing Athena Sols for Chromium-based browser development offers numerous benefits, including a streamlined development process, flexible and highly customizable solutions, significant ROI through optimized processes, and accelerated business growth with data-driven digital solutions. Our expert team ensures that your custom browser is both powerful and efficient, meeting your business's evolving needs.",
  },
  {
    id: 5,
    title: "Why choose Athena Sols as your Chromium-Based Browser Development partner?",
    des: "Athena Sols stands out as a premier technology partner with extensive experience in Chromium-based browser development. Our team of 20+ experts brings a wealth of knowledge, ensuring that your custom browser project is in capable hands. With a global presence and a people-driven approach, we deliver innovative, high-quality solutions tailored to your specific business needs.",
  },
];

const AifaqsChromium = () => {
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

export default AifaqsChromium