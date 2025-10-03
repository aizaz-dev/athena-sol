
import React from "react";
import Changing from "../../_components/Home/Changing/Changing";
import Counter from "../../_components/Home/Counter/Counter";
import Persionalize from "../../_components/Home/Personalize/Personalize";
import OurWork from "../../_components/Home/OurWork/OurWork";
import AiFaQ from "../../_components/Services/AiFaqs/AiFaQ";
import Hero from "../../_components/Home/Hero/Hero";
import Script from "next/script";
import "./Home.scss";
export const metadata = {
  title:
    "Athena Sols | Website development | Custom Software | Chatbots agency",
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

function Home() {
  
  return (
    <>
      <Script id="5"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      ></Script>
      <Script id="6">
        {`window.dataLayer = window.dataLayer || [];`}
        {`function gtag(){dataLayer.push(arguments)};`}
        {`gtag('js', new Date());`}
        {`gtag('config', 'G-P8VX6M24K9');`}
      </Script>
      <div className="home_container">
        <Hero />
        {/* <Video /> */}
        <Changing />
        <Counter />
        {/* <Technology /> */}
        <Persionalize />
        {/* <OurTeam /> */}
        <OurWork />
        {/* <Blog /> */}
        <AiFaQ />
      </div>
    </>
  );
}

export default Home;
