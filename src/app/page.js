import React from "react";
import Video from "./_components/Home/Video/Video";
import Changing from "./_components/Home/Changing/Changing";
import Counter from "./_components/Home/Counter/Counter";
import Persionalize from "./_components/Home/Personalize/Personalize";
import OurWork from "./_components/Home/OurWork/OurWork";
import AiFaQ from "./_components/Services/AiFaqs/AiFaQ";
import Hero from "./_components/Home/Hero/Hero";
import Head from "next/head";

// Import blog components
import BlogHeroSection from './_components/BlogLayouts/BlogHeroSection/BlogHeroSection';
import BlogGridSection from './_components/BlogLayouts/BlogGridSection/BlogGridSection';
import BlogCallToAction from './_components/BlogLayouts/BlogCallToAction/BlogCallToAction';

// Example blog posts data
const featuredPosts = [
  {
    title: "Transforming WordPress Sites into React/Next.js Platforms",
    image: "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2Fwordpress-sites-into-reactjs-nextjs%2F1.webp?alt=media&token=78fd16ab-f060-48c0-a9ba-e758612436c7",
    link: "/blog/wordpress-sites-into-reactjs-nextjs"
  },
  {
    title: "Converting Figma Designs into High-Performance React/Next.js Applications",
    image: "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2Fwordpress-sites-into-reactjs-nextjs%2FweE_58dwRXqqfc4LRA5iHA.webp?alt=media&token=0e460894-983d-46cc-9331-b70adb1ec7d7",
    link: "/blog/figma-to-react-nextjs"
  },
  {
    title: "How to Create Your First Astro App: A Beginner's Guide",
    image: "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2FFirst_Astro_App%2F095Du4zFSO6MMQyMjh27Tw.webp?alt=media&token=3fac50d6-80c6-405c-9475-ff18d37c4905",
    link: "/blog/first-astro-app"
  }
];

const technologyPosts = [
  {
    title: "Top 10 Headless CMS Platforms for Modern Web Development",
    category: "Headless CMS Platforms",
    image: "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2FHeadless-CMS-Platforms%2F6QqoURC5QHe0saQii4i1Uw.webp?alt=media&token=f12b05dc-026e-4b43-80be-f6a4559cf462",
    link: "/blog/Headless-CMS-Platforms"
  },
  {
    title: "Top 5 Budget-Friendly Apple Products for React Native Developers",
    category: "Budget-Friendly Apple Products",
    image: "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2FBudgetfriendly-Macbooks%2FN_UgVb9ESCKZx4tdrbWl5A.webp?alt=media&token=d52856a5-f87d-4fe0-84b4-697482fd8bbf",
    link: "/blog/Macbook-ReactNative"
  }
];

// Example CTA data
const ctaParagraphs = [
  {
    text: "Follow us on {link-0} to keep up to date with our travels or find out more about us on our {link-1} page."
  },
  {
    text: "Otherwise, just have a click around. Our {link-2} page is a good place to start, or, if you know where you'd like to go, check out our {link-3} page."
  },
  {
    text: "If you are ready to start booking your next trip, head over to our {link-4} page for some helpful links."
  }
];

const ctaLinks = [
  { text: "Instagram", url: "#", className: "secondary" },
  { text: "about", url: "#", className: "secondary" },
  { text: "explore", url: "#", className: "text_blue" },
  { text: "places", url: "#", className: "secondary" },
  { text: "resources", url: "#", className: "secondary" }
];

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
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords.join(", ")} />
        <meta name="author" content="Athena Sols" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.athenasols.com/" />

        {/* Open Graph Meta Tags for social media */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content="https://www.athenasols.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.athenasols.com/" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:url" content="https://www.athenasols.com/" />
        <meta
          name="twitter:image"
          content="https://www.athenasols.com/your-image.jpg"
        />
      </Head>
      <div className="home_container overflow-x-hidden">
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
