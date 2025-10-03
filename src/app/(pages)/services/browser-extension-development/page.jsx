import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./browserextension.scss";
import BrowserDevelopment from "../../../_components/BrowserDevelpment/BrowserDevelopment";
import BrowserExcel from "../../../_components/BrowserExcel/BrowserExcel";
import BrowserExperience from "../../../_components/BrowserExperience/BowerExperience";
import BrowserSlider from "../../../_components/BrowserSlider/BrowserSlider";
import BrowserAichat from "../../../_components/BrowserAichat/BrowserAichat";
import BrowserProcess from "../../../_components/BrowserProcess/BrowserProcess";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";
import AifaqsBrowser from "../../../_components/AifaqsBrowser/AifaqsBrowser";


export const metadata = {
  title: "Browser Extension Development | Athena Sols",
  description:
    "Enhance your web experience with custom browser extensions developed by Athena Sols. We specialize in creating powerful, user-friendly extensions tailored to your needs.",
  keywords: [
    "browser extension development",
    "custom browser extensions",
    "Chrome extensions",
    "Firefox extensions",
    "web extensions",
    "Athena Sols",
    "extension development services",
    "browser plugins",
    "browser tools",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Browser Extension Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Athena Sols specializes in developing custom browser extensions for Chrome, Firefox, and other browsers. Enhance your web functionality with our tailored solutions."
        />
        <meta
          name="keywords"
          content="Browser Extension Development, Custom Extensions, Chrome Extensions, Firefox Extensions, Web Extensions, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/browser-extension-development" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <BrowserDevelopment />
        </section>
        <section>
          <BrowserExcel />
        </section>
        <section>
          <BrowserExperience />
        </section>
        <section>
          <BrowserSlider />
        </section>
        <section>
          <BrowserAichat />
        </section>
        <section>
          <BrowserProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <AifaqsBrowser />
        </section>
      </div>
    </>
  );
};

export default page;
