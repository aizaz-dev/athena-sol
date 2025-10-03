"use client";
import React, { useState } from "react";
import Heading from "../../Heading/Heading";
import Head from "next/head";
import "./FigmatoNextfaqs.scss";

const data = [
    {
      id: 1,
      title: "What services does Athena Sols offer for Figma to Next.js conversion?",
      des: "Athena Sols specializes in converting Figma designs into responsive and high-performance Next.js applications. We handle everything from design adaptation to full-stack development, ensuring that your Figma prototypes are seamlessly integrated into scalable web applications.",
    },
    {
      id: 2,
      title: "Why should I choose Athena Sols for Figma to Next.js conversion?",
      des: "With over 7 years of experience, Athena Sols offers expert Figma-to-Next.js conversion services. Our skilled team ensures that your Figma designs are efficiently translated into a fully functional Next.js website, optimizing both design fidelity and performance.",
    },
    {
      id: 3,
      title: "What is the process followed by Athena Sols for Figma to Next.js conversion?",
      des: "Our process for converting Figma designs into Next.js websites involves four key steps: Consultation & Analysis, Design Adaptation, Development & Integration, and Testing & Launch. We start by understanding your Figma designs, followed by adapting them to Next.js, developing the application, and testing before launching.",
    },
    {
      id: 4,
      title: "Does Athena Sols provide post-launch support for Figma to Next.js projects?",
      des: "Yes, Athena Sols offers comprehensive post-launch support for Figma to Next.js projects. We provide ongoing maintenance, updates, and enhancements to ensure your website remains optimized and continues to perform well as your business evolves.",
    },
    {
      id: 5,
      title: "Can Athena Sols help with e-commerce website development using Figma designs?",
      des: "Absolutely! Athena Sols can convert your Figma e-commerce designs into fully functional Next.js-based e-commerce websites. We integrate essential e-commerce functionalities like secure payment gateways, shopping carts, and inventory management to empower your online business.",
    },
    {
      id: 6,
      title: "What technologies does Athena Sols use for Figma to Next.js development?",
      des: "For Figma to Next.js development, we leverage Next.js, React, Tailwind CSS, and other modern web development tools. We ensure the final product is responsive, scalable, and optimized for performance, delivering an outstanding user experience.",
    },
    {
      id: 7,
      title: "How does Athena Sols ensure the efficiency of Figma to Next.js conversion services?",
      des: "We employ a streamlined workflow and a skilled team of developers to ensure timely, cost-effective delivery of Figma to Next.js projects. Our full-stack expertise ensures high-quality, scalable, and efficient solutions that meet your business needs.",
    },
    {
      id: 8,
      title: "Can Athena Sols redesign my existing website using Figma designs?",
      des: "Yes, Athena Sols can redesign your existing website based on Figma designs. Whether you need a complete redesign or just a refresh, we ensure the new design is seamlessly implemented into a modern, responsive Next.js framework that improves user experience and business performance.",
    },
  ];
  


const FigmatoNextfaqs = () => {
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
  <title>Figma to Next.js Conversion | Athena Sols</title>
  <meta
    name="description"
    content="Discover how Athena Sols can convert your Figma designs into high-performance, responsive Next.js websites, ensuring seamless functionality and modern design integration."
  />
  <meta
    name="keywords"
    content="Figma to Next.js, Web Development, Next.js Development, Figma Design Conversion, Custom Web Development, Responsive Web Design, Tailored Web Solutions, Athena Sols"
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

export default FigmatoNextfaqs