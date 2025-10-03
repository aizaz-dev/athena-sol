"use client"
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./AifaqsBrowser.scss"

const data = [
  {
      id: 1,
      title: "What is browser extension development?",
      des: "Browser extension development involves creating add-ons or plugins that enhance the functionality of web browsers. These extensions can perform a variety of tasks, from blocking ads to managing passwords, and are tailored to specific business needs to improve user experience and efficiency."
  },
  {
      id: 2,
      title: "What custom browser extension services does Athena Sols offer?",
      des: "Athena Sols offers a comprehensive range of browser extension development services, including custom design, development, API integration, security compliance, and ongoing maintenance. We build extensions that are tailored to your business requirements, ensuring seamless integration and enhanced functionality."
  },
  {
      id: 3,
      title: "How does Athena Sols ensure the security of browser extensions?",
      des: "Athena Sols prioritizes security and privacy in all our browser extension development projects. We adhere to industry best practices and regulations to ensure that your extensions are secure, protecting user data and maintaining compliance with relevant standards."
  },
  {
      id: 4,
      title: "What platforms does Athena Sols use for browser extension development?",
      des: "Athena Sols utilizes a variety of platforms and technologies, including JavaScript, HTML, CSS, and browser-specific APIs, to develop high-quality, custom browser extensions. Our expertise spans across multiple browsers, ensuring compatibility and performance."
  },
  {
      id: 5,
      title: "What is the typical development process for a custom browser extension?",
      des: "Our development process includes consultation and planning, design and prototyping, development and testing, and launch and maintenance. We work closely with you throughout each step to ensure the extension meets your specific needs and delivers optimal performance."
  },
  {
      id: 6,
      title: "Why should I choose Athena Sols for browser extension development?",
      des: "With over 7 years of experience and a team of 20+ experts, Athena Sols offers unmatched expertise in custom browser extension development. We provide flexible, efficient solutions that are tailored to your business needs, ensuring maximum ROI and accelerated growth."
  }
];


const AifaqsBrowser = () => {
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

export default AifaqsBrowser