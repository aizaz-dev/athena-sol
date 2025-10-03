"use client"
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./aifaqsCustom.scss";

const data = [
  {
    id: 1,
    title: "What services does Athena Sols offer under Custom Software Development?",
    des: "Athena Sols offers a wide range of custom software development services, including enterprise applications, SaaS applications, HIPAA-compliant applications, e-commerce platforms, third-party application integrations, and custom ERP systems. Our solutions are designed to enhance operational efficiency and drive business growth."
  },
  {
    id: 2,
    title: "How does Athena Sols approach custom software development?",
    des: "Athena Sols follows a comprehensive custom software development process that includes planning and requirements gathering, design and prototyping, development and testing, and deployment and maintenance. Our method ensures that the software is tailored precisely to your business needs."
  },
  {
    id: 3,
    title: "What platforms does Athena Sols use for custom software development?",
    des: "Athena Sols leverages a variety of platforms and technologies to deliver robust and scalable custom software solutions. We use the latest tools and frameworks to ensure that our solutions meet the highest standards of performance and security."
  },
  {
    id: 4,
    title: "How can Athena Sols’ custom software solutions benefit my business?",
    des: "Athena Sols’ custom software solutions are designed to boost your business by streamlining operations, enhancing efficiency, and providing real-time business intelligence. Our solutions are cost-effective and tailored to meet the evolving needs of your organization."
  },
  {
    id: 5,
    title: "What makes Athena Sols a top choice for custom software development?",
    des: "Athena Sols is a top choice for custom software development due to our extensive experience, a team of 20+ experts, global presence, and people-driven approach. We are committed to delivering innovative solutions that drive business success."
  },
  {
    id: 6,
    title: "Does Athena Sols offer post-development support for custom software?",
    des: "Yes, Athena Sols offers comprehensive post-development support, including regular maintenance, updates, and ongoing enhancements to ensure your custom software continues to perform optimally as your business evolves."
  },
  {
    id: 7,
    title: "Can Athena Sols integrate custom software with third-party applications?",
    des: "Absolutely, Athena Sols specializes in integrating custom software solutions with third-party applications, systems, and APIs to enhance functionality and streamline your business processes."
  },
  {
    id: 8,
    title: "Why is custom software development important for businesses?",
    des: "Custom software development is crucial for businesses as it provides solutions tailored specifically to their unique needs, enabling them to achieve greater efficiency, scalability, and competitive advantage in the market."
  },
];


const AifaqsCustom = () => {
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

export default AifaqsCustom