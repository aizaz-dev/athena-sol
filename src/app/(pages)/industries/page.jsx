import React from "react";
import Health from "../../_components/industries/HealthTeach/Health";
// import Capabilities from "../../_components/industries/Capabilities/Capabilities";
import XevenSolution from "../../_components/Services/Xeven/XevenSolution";
// import AiBlog from "../../_components/Services/AiBlog/AiBlog";
import AiFaQ from "../../_components/Services/AiFaqs/AiFaQ";
import "./industries.scss";
import Script from "next/script";
export const metadata = {
  title:
    "Athena Sols Idustries | Website development | Custom Software | Chatbots agency",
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

const Industries = () => {
  return (
    <>
      <Script id="7"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      ></Script>
      <Script id="8">
        {`window.dataLayer = window.dataLayer || [];`}
        {`function gtag(){dataLayer.push(arguments)};`}
        {`gtag('js', new Date());`}
        {`gtag('config', 'G-P8VX6M24K9');`}
      </Script>

      <div className="industries_container">
        <Health />
        {/* <Capabilities /> */}
        <XevenSolution />
        {/* <AiBlog /> */}
        <AiFaQ />
      </div>
    </>
  );
};

export default Industries;
