import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./Webdevelpment.scss";
import Webdevelopmentdev from "../../../_components/Webdevelopmentdev/Webdevelopmentdev";
import ExcelEmerging from "../../../_components/Services/ExcelEmerg/ExcelEmerging";
import WevdevExperience from "../../../_components/WebdevExperience/WebdevExperience";
import WebdevSlider from "../../../_components/WebdevSlider/WebdevSlider";
import WebdevAiChat from "../../../_components/WebdevAichat/WebdevAichat";
import WebdevProcess from "../../../_components/WebdevProcess/WebdevProcess";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";
import AifaqsWeb from "../../../_components/AifaqsWeb/AifaqsWeb";

export const metadata = {
  title: "Web Development | Athena Sols",
  description:
    "Discover Athena Sols' top-notch Web Development services, tailored to build responsive, secure, and scalable websites. Transform your digital presence with our expert solutions.",
  keywords: [
    "web development",
    "responsive web design",
    "website security",
    "scalable web solutions",
    "web development services",
    "Athena Sols",
    "custom web development",
    "web app development",
    "UI/UX design",
    "e-commerce solutions",
  ],
};

const Webdevelopment = () => {
  return (
    <>
      <Head>
        <title>Web Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Explore Athena Sols' comprehensive Web Development services. We specialize in creating responsive, secure, and scalable websites tailored to your business needs."
        />
        <meta
          name="keywords"
          content="Web Development, Responsive Design, Website Security, Scalable Solutions, Custom Web Development, Web Applications, E-commerce Development, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/web-development" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <Webdevelopmentdev />
        </section>
        <section>
          <ExcelEmerging />
        </section>
        <section>
          <WevdevExperience />
        </section>
        <section>
          <WebdevSlider />
        </section>
        <section>
          <WebdevAiChat />
        </section>
        <section>
          <WebdevProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <AifaqsWeb />
        </section>
      </div>
    </>
  );
};

export default Webdevelopment;
