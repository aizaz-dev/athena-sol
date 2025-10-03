import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./customsoftware.scss";
import CustomDevelopment from "../../../_components/CustomDevelopment/CustomDevelopment";
import CustomPersonalise from "../../../_components/CustomPersonalise/CustomPersonalise";
import CustomExperience from "../../../_components/CustomExperience/CustomExperience";
import CustomSlider from "../../../_components/CustomSlider/CustomSlider";
import CustomAichat from "../../../_components/CustomAichat/CustomAichat";
import CustomProcess from "../../../_components/CustomProcess/CustomProcess";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";
import AifaqsCustom from "../../../_components/AifaqsCustom/AifaqsCustom"

export const metadata = {
  title: "Custom Software Development | Athena Sols",
  description:
    "Unlock the potential of your business with Athena Sols' Custom Software Development services. Tailored software solutions designed to meet your unique business requirements.",
  keywords: [
    "custom software development",
    "tailored software solutions",
    "business software",
    "software development services",
    "Athena Sols",
    "custom applications",
    "enterprise software",
    "software process automation",
    "software consulting",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Custom Software Development Services | Athena Sols</title>
        <meta
          name="description"
          content="Explore Athena Sols' Custom Software Development services. We design and develop tailored software solutions to meet your specific business needs."
        />
        <meta
          name="keywords"
          content="Custom Software Development, Tailored Software Solutions, Business Software, Software Development Services, Enterprise Software, Software Automation, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/custom-software-development" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <CustomDevelopment />
        </section>
        <section>
          <CustomPersonalise />
        </section>
        <section>
          <CustomExperience />
        </section>
        <section>
          <CustomSlider />
        </section>
        <section>
          <CustomAichat />
        </section>
        <section>
          <CustomProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <AifaqsCustom />
        </section>
      </div>
    </>
  );
};

export default page;
