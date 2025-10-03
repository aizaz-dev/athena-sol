import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import Development from "../../_components/Services/Development/Development";
import ExcelEmerging from "../../_components/Services/ExcelEmerg/ExcelEmerging";
import AiExperince from "../../_components/Services/AiExperince/AiExperince";
import AiFaQ from "../../_components/Services/AiFaqs/AiFaQ";
import AiChat from "../../_components/Services/AiChat/AiChat";
import DevelopmentProcess from "../../_components/Services/Developmentpro/DevelopmentProcess";
import XevenSolution from "../../_components/Services/Xeven/XevenSolution";
import SimpleSlider from "../../_components/Services/SimpleSlider/SimpleSlider";
import "./Services.scss";
export const metadata = {
  title:
    "Athena Sols Services | Website development | Custom Software | Chatbots agency",
  description:
    "Athena Sols offers a wide range of digital services including Web Development, Chatbot Development, Custom Software Development, and more. Empower your business with our cutting-edge solutions.",
  keywords: [
    "web development",
    "chatbot development",
    "custom software development",
    "digital transformation",
    "convert wordpress to reactjs",
    "convert wordpress to nextjs",
    "reactjs to wordpress",
    "nextjs to wordpress",
    "psd to reactjs",
    "psd to nextjs",
    "figma to reactjs",
    "figma to nextjs",
    "Athena Sols",
  ],
};

function Services() {
  return (
    <>
      <Head>
        <title>Our Services | Athena Sols</title>
        <meta
          name="description"
          content="Discover the comprehensive range of services offered by Athena Sols, including Web Development, Custom Software Development, Chatbot Development, and more."
        />
        <meta
          name="keywords"
          content="Athena Sols, Web Development, Custom Software Development, Chatbot Development, Browser Extension Development, AI Solutions, Development Process"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/services" />
      </Head>
      <div className="services_container overflow-x-hidden">
        {/* <header>
          <h1>Our Services</h1>
          <p>
            Explore the wide range of services offered by Athena Sols to help
            your business thrive in the digital era.
          </p>
        </header> */}
        <section aria-labelledby="web-development">
          <Development />
        </section>
        <section aria-labelledby="excel-emerging">
          <ExcelEmerging />
        </section>
        <section aria-labelledby="ai-experience">
          <AiExperince />
        </section>
        <section aria-labelledby="simple-slider">
          <SimpleSlider />
        </section>
        <section aria-labelledby="ai-chat">
          <AiChat />
        </section>
        <section aria-labelledby="development-process">
          <DevelopmentProcess />
        </section>
        <section aria-labelledby="xeven-solution">
          <XevenSolution />
        </section>
        <section aria-labelledby="ai-faq">
          <AiFaQ />
        </section>
      </div>
    </>
  );
}

export default Services;
