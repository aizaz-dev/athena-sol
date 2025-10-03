import React from "react";
import ComBanner from "../../_components/Company/Banner/ComBanner";
import Discover from "../../_components/Company/Discover/Discover";
import "../../_components/Company/Discover/Discover.scss";
import Capabilities from "../../_components/industries/Capabilities/Capabilities";
import CompanyTeam from "../../_components/Company/CompanyTeam/CompanyTeam";
import Counter from "../../_components/Home/Counter/Counter";
import Xeven from "../../_components/Company/Xeven/Xeven";
import "./Company.scss";
import Script from "next/script";
export const metadata = {
  title:
    "Athena Sols Agency | Website development | Custom Software | Chatbots agency",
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

function Company() {
  return (
    <>
      <Script
        id="1"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      ></Script>
      <Script id="2">
        {`window.dataLayer = window.dataLayer || [];`}
        {`function gtag(){dataLayer.push(arguments)};`}
        {`gtag('js', new Date());`}
        {`gtag('config', 'G-P8VX6M24K9');`}
      </Script>

      <div className="company_container">
        <ComBanner />
        <Discover />
        <Capabilities />
        <Counter />
        <Xeven />
      </div>
    </>
  );
}

export default Company;
