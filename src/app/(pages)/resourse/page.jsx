
import React from "react";
import Post from "../../_components/Resources/Post/Post";
import Background from "../../_components/Resources/backgroundPic/Background";
import Script from "next/script";
export const metadata = {
  title:
    "Athena Sols Resources | Website development | Custom Software | Chatbots agency",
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

function Resourse() {
  return (
    <>
      <Script id="11"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      ></Script>
      <Script id="12">
        {`window.dataLayer = window.dataLayer || [];`}
        {`function gtag(){dataLayer.push(arguments)};`}
        {`gtag('js', new Date());`}
        {`gtag('config', 'G-P8VX6M24K9');`}
      </Script>

      <div>
        <Background />
        <Post />
      </div>
    </>
  );
}

export default Resourse;
