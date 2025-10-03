import React from "react";
import Head from "next/head"; // Import Head for SEO meta tags
import "./cosultation.scss";
import Consultationdevelopment from "../../../_components/Cosultationdevelopment/Consultationdevelopment";
import ConsultationExcel from "../../../_components/ConsultationExcel/ConsultationExcel";
import ConsultationExperience from "../../../_components/ConsultationExperience/ConsultationExperience";
import ConsultationSlider from "../../../_components/ConsultationSlider/ConsultationSlider";
import ConsultationAichat from "../../../_components/ConsultationAichat/ConsultationAichat";
import ConsultationProcess from "../../../_components/ConsultationProcess/ConsultationProcess";
import XevenSolution from '../../../_components/Services/Xeven/XevenSolution';
import AifaqsConsult from "../../../_components/AifaqsConsult/AifaqsConsult";

export const metadata = {
  title: "Consultation and Training | Athena Sols",
  description:
    "Enhance your team's skills with expert consultation and training services from Athena Sols. Tailored to meet your business needs, we provide comprehensive training solutions.",
  keywords: [
    "consultation and training",
    "business consultation",
    "training services",
    "skill development",
    "Athena Sols",
    "corporate training",
    "business training",
    "consultation services",
    "professional development",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Consultation and Training Services | Athena Sols</title>
        <meta
          name="description"
          content="Athena Sols offers expert consultation and training services to help your team excel. We provide tailored training solutions to meet your business goals."
        />
        <meta
          name="keywords"
          content="Consultation and Training, Business Consultation, Training Services, Skill Development, Corporate Training, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/consultation-training" />
      </Head>
      <div className="services_container overflow-x-hidden">
        <section>
          <Consultationdevelopment />
        </section>
        <section>
          <ConsultationExcel />
        </section>
        <section>
          <ConsultationExperience />
        </section>
        <section>
          <ConsultationSlider />
        </section>
        <section>
          <ConsultationAichat />
        </section>
        <section>
          <ConsultationProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <AifaqsConsult />
        </section>
      </div>
    </>
  );
};

export default page;
