import "./figmatonext.scss";
import Head from "next/head"; // Import Head for SEO meta tags
import FigmaNextjsBanner from "../../../_components/Figma-to-Nextjs/FigmaNextjsBanner/FigmaNextjsBanner";
import FigamtonextExcel from "../../../_components/Figma-to-Nextjs/FigamtonextExcel/FigamtonextExcel";
import FigmatoExperience from "../../../_components/Figma-to-Nextjs/FigmatoExperience/FigmatoExperience";
import FigmatoSlider from "../../../_components/Figma-to-Nextjs/FigmatoSlider/FigmatoSlider";
import FigmatoProcess from "../../../_components/Figma-to-Nextjs/FigmatoProcess/FigmatoProcess";
import FigmatoNextfaqs from "../../../_components/Figma-to-Nextjs/FigmatoNextfaqs/FigmatoNextfaqs";

import WebdevAiChat from "../../../_components/WebdevAichat/WebdevAichat";
import XevenSolution from "../../../_components/Services/Xeven/XevenSolution";

export const metadata = {
  title: "Figma to Next.js Conversion | Athena Sols",
  description:
    "Transform your Figma designs into high-performance, fully-responsive Next.js websites with Athena Sols. Our expert team ensures seamless functionality and modern design integration for your web projects.",
  keywords: [
    "Figma to Next.js",
    "Next.js development",
    "Figma design conversion",
    "web development",
    "responsive web design",
    "custom web development",
    "web app development",
    "UI/UX design",
    "Figma to React",
    "Tailored web solutions",
    "Athena Sols",
  ],
};

const page = () => {
  return (
    <>
      <Head>
        <title>Figma to Next.js Conversion | Athena Sols</title>
        <meta
          name="description"
          content="Transform your Figma designs into fully-responsive, high-performance Next.js websites with Athena Sols. We provide seamless design integration and expert development to bring your ideas to life."
        />
        <meta
          name="keywords"
          content="Figma to Next.js, Next.js development, Figma design conversion, web development, responsive web design, custom web development, web app development, UI/UX design, Tailored web solutions, Athena Sols"
        />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.athenasols.com/services/convert-figma-to-nextjs"
        />
      </Head>

      <div className="services_container overflow-x-hidden">
        <section>
          <FigmaNextjsBanner />
        </section>
        <section>
          <FigamtonextExcel />
        </section>
        <section>
          <FigmatoExperience />
        </section>
        <section>
          <FigmatoSlider />
        </section>
        <section>{/* <WebdevAiChat /> */}</section>
        <section>
          <FigmatoProcess />
        </section>
        <section>
          <XevenSolution />
        </section>
        <section>
          <FigmatoNextfaqs />
        </section>
      </div>
    </>
  );
};

export default page;
