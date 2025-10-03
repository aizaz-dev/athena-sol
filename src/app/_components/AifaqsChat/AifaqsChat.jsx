"use client"
import React, { useState } from "react";
import Heading from "../Heading/Heading";
import Head from "next/head";
import "./aifaqschat.scss";

const data = [
  {
    id: 1,
    title: "What services does Athena Sols offer under AI Chatbot Development?",
    des: "Athena Sols offers end-to-end AI chatbot development services including design, development, integration, and support. Our chatbots engage users in meaningful conversations 24/7, tailored to meet specific business needs."
  },
  {
    id: 2,
    title: "How does Athena Sols ensure the quality of AI chatbots post-deployment?",
    des: "Athena Sols provides regular updates, upgrades, and issue resolution support post-deployment. Our dedicated engineers monitor and troubleshoot chatbots to ensure optimal performance."
  },
  {
    id: 3,
    title: "Can Athena Sols develop multilingual AI chatbots?",
    des: "Yes, Athena Sols specializes in developing multilingual AI chatbots that can converse seamlessly in different languages, providing localized support and enhancing customer satisfaction across diverse markets."
  },
  {
    id: 4,
    title: "What types of AI chatbots does Athena Sols develop?",
    des: "Athena Sols develops various AI chatbots, including AI virtual assistants, voice assistant chatbots, medical chatbots, legal chatbots, social media chatbots, and vision-based chatbots."
  },
  {
    id: 5,
    title: "What platforms can Athena Sols’ AI chatbots be integrated with?",
    des: "Athena Sols’ AI chatbots can be seamlessly integrated with various platforms including websites, social media, e-commerce portals, Android applications, iOS applications, and web-based applications."
  },
  {
    id: 6,
    title: "Why should businesses choose Athena Sols for AI Chatbot Development?",
    des: "Businesses should choose Athena Sols for our expertise in chatbot development, experience across diverse industries, use of advanced technologies, customized solutions, scalable chatbots, and commitment to security."
  },
  {
    id: 7,
    title: "What are the cost-saving benefits of Athena Sols’ AI chatbots?",
    des: "Athena Sols’ AI chatbots automate repetitive tasks that would otherwise require human intervention, translating into significant cost savings as chatbots do not demand salaries or benefits."
  },
  {
    id: 8,
    title: "How do Athena Sols’ AI chatbots provide data-driven insights?",
    des: "Athena Sols’ AI chatbots collect valuable customer data, providing insights into their preferences, needs, and behaviors, empowering businesses to make informed decisions and personalize customer experiences."
  }
];




const AifaqsChat = () => {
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

export default AifaqsChat