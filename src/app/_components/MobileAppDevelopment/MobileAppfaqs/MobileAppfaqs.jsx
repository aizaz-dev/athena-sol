"use client";
import React, { useState } from "react";
import Heading from "../../Heading/Heading";
import Head from "next/head";
import "./MobileAppfaqs.scss";

const data = [
  {
    id: 1,
    title:
      "What services does Athena Sols offer under Custom Mobile App Development?",
    des: "Athena Sols offers end-to-end custom mobile app development services, including app design, development, testing, deployment, and support, tailored to meet specific business needs.",
  },
  {
    id: 2,
    title:
      "How does Athena Sols ensure the quality of mobile apps post-deployment?",
    des: "Athena Sols provides regular updates, upgrades, and issue resolution post-deployment. Our team ensures optimal app performance through continuous monitoring and support.",
  },
  {
    id: 3,
    title: "Can Athena Sols develop cross-platform mobile apps?",
    des: "Yes, Athena Sols specializes in developing cross-platform mobile apps using technologies like React Native and Flutter, ensuring seamless functionality across both Android and iOS platforms.",
  },
  {
    id: 4,
    title: "What types of mobile apps does Athena Sols develop?",
    des: "Athena Sols develops various mobile apps, including e-commerce apps, healthcare apps, education apps, social networking apps, on-demand service apps, and enterprise-level apps.",
  },
  {
    id: 5,
    title: "What platforms can Athena Sols’ mobile apps be deployed on?",
    des: "Athena Sols’ mobile apps can be deployed on Android, iOS, and web-based platforms, ensuring maximum reach and usability.",
  },
  {
    id: 6,
    title:
      "Why should businesses choose Athena Sols for Mobile App Development?",
    des: "Businesses should choose Athena Sols for our expertise in mobile app development, use of advanced technologies, innovative design, and commitment to delivering secure, scalable, and customized solutions.",
  },
  {
    id: 7,
    title: "What are the cost-saving benefits of Athena Sols’ mobile apps?",
    des: "Athena Sols’ mobile apps streamline business processes, improve customer engagement, and automate workflows, leading to significant cost savings and enhanced efficiency.",
  },
  {
    id: 8,
    title: "How do Athena Sols’ mobile apps empower businesses?",
    des: "Athena Sols’ mobile apps empower businesses by enhancing customer experiences, providing real-time data insights, and enabling businesses to stay competitive in a digital-first world.",
  },
];

const MobileAppfaqs = () => {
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

export default MobileAppfaqs;
