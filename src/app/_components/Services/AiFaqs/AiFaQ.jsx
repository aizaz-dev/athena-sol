"use client"
import React, { useState, useEffect } from "react";
import Heading from "../../Heading/Heading";
import Head from "next/head";
import "../AiFaqs/AiFaQ.scss";
import AOS from "aos";
import "aos/dist/aos.css";

const data = [
  {
    id: 1,
    title: "What type of services does Athena Sols offer?",
    des: "Athena Sols provides a comprehensive range of services to meet your business needs. Our offerings include Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development. From crafting dynamic websites to developing tailored software solutions, we deliver innovative services to propel your business forward in the digital age.",
  },
  {
    id: 2,
    title: "Does Athena Sols offer post-development support?",
    des: "Yes, Athena Sols provides comprehensive post-development support for all our services, including Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development. We are committed to ensuring that your solutions run smoothly and efficiently beyond the initial development phase.",
  },
  {
    id: 3,
    title:
      "How do I choose the right Chatbot development company for my business?",
    des: "Selecting the right Chatbot development company is pivotal for your business. Evaluate factors such as expertise in Chatbot Development, reputation in software development, post-development support, and cost-effectiveness. Ensure that the company's offerings align with your unique business requirements for optimal results.",
  },
  {
    id: 4,
    title: "Why choose Athena Sols as your technology partner?",
    des: "Athena Sols stands out as a premier technology partner with a track record of excellence across diverse domains. Our seasoned team is dedicated to delivering exceptional results, specializing in Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development. With a relentless focus on innovation, we empower businesses to thrive in today's digital landscape.",
  },
  {
    id: 5,
    title: "How are Athena Sols developers different?",
    des: "Athena Sols developers are distinguished by their unwavering dedication, expertise, and commitment to excellence. Specializing in a wide array of domains including Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, Consultation and Training, and Chromium-Based Browser Development, our developers excel in delivering innovative solutions tailored to your business needs. Furthermore, they prioritize transparent communication, fostering a collaborative environment where ideas flourish and client satisfaction is paramount.",
  },
  {
    id: 6,
    title: "Which software is best for mobile app development?",
    des: "Selecting the best software for mobile app development hinges on various factors such as project requirements, platform, and budget considerations. Consult with our industry experts to receive tailored guidance on choosing the most suitable tools and technologies for your Custom Mobile App Development project.",
  },
  {
    id: 7,
    title: "Why are UI/UX services important?",
    des: "UI/UX services play a crucial role as they directly influence user satisfaction. Our UI/UX design services prioritize creating digital products that are not only visually captivating but also intuitive and user-friendly. By focusing on enhancing the overall user experience, we ensure that your digital solutions resonate with your audience and drive engagement and loyalty.",
  },
  {
    id: 8,
    title: "Will Athena Sols do custom web development work?",
    des: "Absolutely, Athena Sols specializes in Custom Web Development Services tailored to meet the unique needs of businesses. Our dedicated team employs modern technologies and a proven approach to craft websites that perfectly align with your business goals and brand identity. Whether you require a simple website or a complex web application, we are committed to delivering solutions that exceed your expectations.",
  },
];

function AiFaQ() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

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
          <div data-aos="fade-up" data-aos-delay="200">
            <Heading faq="Frequently Asked Questions" />
          </div>
          <div className="AiFaqs_wrapper" data-aos="fade-up" data-aos-delay="400">
            <div className="data">
              {data.map((item, i) => (
                <div 
                  key={item.id} 
                  data-aos="fade-up" 
                  data-aos-delay={500 + (i * 100)}
                >
                  <div className="item" onClick={() => toggle(i)}>
                    <h2>{item.title}</h2>
                    <span className="toggle-icon">{selected === i ? "-" : "+"}</span>
                  </div>
                  <div className={selected === i ? "show" : "content"}>
                    <p>{item.des}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AiFaQ;
