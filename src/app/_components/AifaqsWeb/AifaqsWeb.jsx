"use client";
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./aifaqsweb.scss";

const data = [
  {
    id: 1,
    title: "What custom web development services does Athena Sols offer?",
    des: "Athena Sols offers a comprehensive range of custom web development services, including website design, front-end and back-end development, CMS development, e-commerce development, API & database integration, and web app development. We specialize in creating tailored solutions that meet the unique needs of our clients.",
  },
  {
    id: 2,
    title: "Why should I choose Athena Sols for web development?",
    des: "Athena Sols is a leading web development company with over 7 years of experience and a team of 20+ experts. We provide custom web solutions designed to drive innovation, efficiency, and success. Our global presence and people-driven approach ensure exceptional results tailored to your business needs.",
  },
  {
    id: 3,
    title: "What is the process followed by Athena Sols for web development?",
    des: "Our web development process includes four key steps: Consultation & Planning, Design & Prototyping, Development & Testing, and Launch & Maintenance. We start with a thorough analysis of your needs, followed by designing user-friendly prototypes, coding and testing the website, and providing ongoing support after launch.",
  },
  {
    id: 4,
    title: "Does Athena Sols provide post-development support?",
    des: "Yes, Athena Sols provides comprehensive post-development support. We offer ongoing maintenance, updates, and enhancements to ensure your website continues performing optimally as your business evolves. Our support services are designed to keep your web solutions running smoothly and efficiently.",
  },
  {
    id: 5,
    title: "Can Athena Sols help with e-commerce website development?",
    des: "Absolutely! We specialize in e-commerce development, incorporating essential functionalities like online shopping carts, secure payment gateways, and inventory management systems. Our solutions are designed to empower your online business and drive success in the digital marketplace.",
  },
  {
    id: 6,
    title: "What platforms does Athena Sols use for web development?",
    des: "We work with a variety of platforms including WordPress, Wix, Shopify, Joomla, and Drupal for CMS development. For web applications, we use full-stack frameworks such as Laravel, Django, and Ruby on Rails, ensuring robust and scalable solutions tailored to your needs.",
  },
  {
    id: 7,
    title: "How does Athena Sols ensure the efficiency of their web development services?",
    des: "Our streamlined development approach and extensive experience in full-stack development across multiple platforms ensure that we deliver high-quality, custom web solutions on time and within budget. We efficiently manage the entire software development lifecycle to optimize costs and productivity.",
  },
  {
    id: 8,
    title: "Can Athena Sols redesign my existing website?",
    des: "Yes, Athena Sols offers website redesign services. We can revamp your existing site with a fresh design, improved user experience, and updated features to better meet your business goals. Our team will work closely with you to ensure the redesigned website aligns with your vision and brand identity.",
  },
];

const AifaqsWeb = () => {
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
  );
};

export default AifaqsWeb;
