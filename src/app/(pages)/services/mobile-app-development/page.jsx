import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./mobileapp.scss";
import MobileAppDevelopment from "../../../_components/MobileAppDevelopment/MobileAppHero/MobileAppHero";
import MobileExcel from "../../../_components/MobileAppDevelopment/MobileExcel/MobileExcel";
import MobileAppExperience from "../../../_components/MobileAppDevelopment/MobileAppExperience/MobileAppExperience";
import MobileAppdev from "../../../_components/MobileAppDevelopment/MobileAppdev/MobileAppdev";
import MobileAppAi from "../../../_components/MobileAppDevelopment/MobileAppAi/MobileAppAi";
import MobileAppProcess from "../../../_components/MobileAppDevelopment/MobileAppProcess/MobileAppProcess";
import MobileAppfaqs from "../../../_components/MobileAppDevelopment/MobileAppfaqs/MobileAppfaqs";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";

export const metadata = {
  title: "Custom Mobile App Development Services | Athena Sols",
  description:
    "Elevate your business with Athena Sols' custom mobile app development services. We create tailored, user-friendly, and scalable mobile apps to meet your business needs.",
  keywords: [
    "custom mobile app development",
    "mobile app design",
    "cross-platform apps",
    "mobile app solutions",
    "business automation",
    "user-friendly apps",
    "Athena Sols",
    "iOS app development",
    "Android app development",
    "mobile app services",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Custom Mobile App Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Elevate your business with Athena Sols' custom mobile app development services. We create tailored, user-friendly, and scalable mobile apps to meet your business needs."
        />
        <meta
          name="keywords"
          content="Custom Mobile App Development, Mobile App Design, Cross-Platform Apps, Mobile App Solutions, Business Automation, User-Friendly Apps, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.athenasols.com/services/mobile-app-development"
        />
      </Head>

      <div className="services_container overflow-x-hidden">
        <section>
          <MobileAppDevelopment />
        </section>
        <section>
          <MobileExcel />
        </section>
        <section>
          <MobileAppExperience />
        </section>
        <section>
          <MobileAppdev />
        </section>
        <section>
          <MobileAppAi />
        </section>
        <section>
          <MobileAppProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <MobileAppfaqs />
        </section>
      </div>
    </>
  );
};

export default page;
