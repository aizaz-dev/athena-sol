import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./chromium.scss";
import ChromiumDevelopment from "../../../_components/ChromiumDevelopment/ChromiumDevelopment";
import ChromiumExcel from "../../../_components/ChromiumExcel/ChromiumExcel";
import ChromiumExperience from "../../../_components/ChromiumExperience/ChromiumExperience";
import ChromiumSlider from "../../../_components/ChromiumSlider/ChromiumSlider";
import ChromiumAichat from "../../../_components/ChromiumAichat/ChromiumAichat";
import ChromiumProcess from "../../../_components/ChromiumProcess/ChromiumProcess";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";
import AifaqsChromium from "../../../_components/AifaqsChromium/AifaqsChromium";

export const metadata = {
  title: "Chromium-Based Browser Development | Athena Sols",
  description:
    "Athena Sols offers expert Chromium-based browser development services. Create custom browsers with enhanced security, performance, and unique features tailored to your needs.",
  keywords: [
    "Chromium-based browser development",
    "custom browser development",
    "browser security",
    "browser customization",
    "Athena Sols",
    "Chromium development services",
    "custom Chromium browsers",
    "browser performance optimization",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Chromium-Based Browser Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Explore Athena Sols' expertise in Chromium-based browser development. We specialize in creating custom browsers with enhanced features tailored to your business needs."
        />
        <meta
          name="keywords"
          content="Chromium-Based Browser Development, Custom Browser Development, Browser Security, Browser Customization, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/chromium-browser-development" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <ChromiumDevelopment />
        </section>
        <section>
          <ChromiumExcel />
        </section>
        <section>
          <ChromiumExperience />
        </section>
        <section>
          <ChromiumSlider />
        </section>
        <section>
          <ChromiumAichat />
        </section>
        <section>
          <ChromiumProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <AifaqsChromium />
        </section>
      </div>
    </>
  );
};

export default page;
