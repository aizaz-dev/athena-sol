import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./cahtbotdev.scss";
import Chatbotdevelpment from "../../../_components/Chatbotdevelpment/Chatbotdevelopment";
import ChatbotExcel from "../../../_components/ChatbotExcel/ChatbotExcel";
import ChatbotExperience from "../../../_components/ChatbotExperience/ChatbotExperience";
import ChatbotWedevelop from "../../../_components/ChatbotWedevelop/ChatbotWedevelop";
import ChatbortIntegrate from "../../../_components/ChatborIntegrate/ChatborIntegrate";
import ChatbotChoose from "../../../_components/ChatbotChoose/ChatbotChoose";
import ChatborBenefit from "../../../_components/ChatbotBenifit/ChatborBenefit";
import ChatbotAichat from "../../../_components/ChatbotAichat/ChatbotAichat";
import AifaqsChat from "../../../_components/AifaqsChat/AifaqsChat";

export const metadata = {
  title: "Customized AI Chatbot Development Services | Athena Sols",
  description:
    "Transform customer interactions with Athena Sols' AI-powered chatbot solutions. Our customized chatbot development services enhance user engagement and streamline business processes.",
  keywords: [
    "AI chatbot development",
    "custom chatbot solutions",
    "chatbot integration",
    "conversational AI",
    "customer engagement",
    "business automation",
    "Athena Sols",
    "chatbot services",
    "AI-powered chatbots",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Customized AI Chatbot Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Enhance customer engagement with Athena Sols' AI-powered chatbot solutions. Our customized chatbot development services are designed to meet your unique business needs."
        />
        <meta
          name="keywords"
          content="AI Chatbot Development, Custom Chatbot Solutions, Chatbot Integration, Conversational AI, Customer Engagement, Business Automation, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/ai-chatbot-development" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <Chatbotdevelpment />
        </section>
        <section>
          <ChatbotExcel />
        </section>
        <section>
          <ChatbotExperience />
        </section>
        <section>
          <ChatbotWedevelop />
        </section>
        <section>
          <ChatbortIntegrate />
        </section>
        <section>
          <ChatbotChoose />
        </section>
        <section>
          <ChatborBenefit />
        </section>
        <section>
          <ChatbotAichat />
        </section>
        <section>
          {/* <AiFaQ /> */}
          <AifaqsChat/>
        </section>
      </div>
    </>
  );
};

export default page;
