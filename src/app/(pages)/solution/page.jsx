import React from "react";
import Augment from "../../_components/Solutions/AugmentITteam/Augment";
import ExceptionalTeam from "../../_components/Solutions/ExceptionalTeam/ExceptionalTeam";
import Counter from "../../_components/Home/Counter/Counter";
import DevelopmentProcess from "../../_components/Services/Developmentpro/DevelopmentProcess";
import SimpleSlider from "../../_components/Services/SimpleSlider/SimpleSlider";
import XevenSolution from "../../_components/Services/Xeven/XevenSolution";
import AiFaQ from "../../_components/Services/AiFaqs/AiFaQ";
import Slider from "../../_components/Solutions/Slider/Slidercom";
import Script from "next/script";
export const metadata = {
  title:
    "Athena Sols Solutions | Website development | Custom Software | Chatbots agency",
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

function Solution() {
  return (
    <>
      <Script
        id="16"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      ></Script>
      <Script id="17">
        {`window.dataLayer = window.dataLayer || [];`}
        {`function gtag(){dataLayer.push(arguments)};`}
        {`gtag('js', new Date());`}
        {`gtag('config', 'G-P8VX6M24K9');`}
      </Script>

      <div>
        <Augment />
        <ExceptionalTeam />
        <Counter />
        <Slider />
        <DevelopmentProcess />
        <SimpleSlider />
        <XevenSolution />
        <AiFaQ />
      </div>
    </>
  );
}

export default Solution;
