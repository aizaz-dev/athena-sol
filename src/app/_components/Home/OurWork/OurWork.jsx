"use client"
import React, { useEffect } from "react";
import "../OurWork/OurWork.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Head from "next/head"; // Import Head for SEO meta tags

function OurWork() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  const workImages = [
    {
      src: "/industry-Specialists/software-world.webp",
      alt: "Recognition by Software World",
      delay: 400
    },
    {
      src: "/industry-Specialists/our_work.webp",
      alt: "Athena Sols Work Showcase",
      delay: 500
    },
    {
      src: "/industry-Specialists/our_work2.webp",
      alt: "Industry Specialist Commendation",
      delay: 600
    }
  ];

  return (
    <div>
      <Head>
        <title>Our Work | Athena Sols</title>
        <meta
          name="description"
          content="Discover the commendations and acknowledgements of our work from industry specialists. Athena Sols is recognized across various platforms for our valuable contributions in the field."
        />
        <meta
          name="keywords"
          content="Our Work, Industry Recognition, Athena Sols, Contributions, Commendations"
        />
      </Head>
      <div className="main_container">
        <div className="ourWork" data-aos="fade-up" data-aos-delay="100">
          <div className="text-box" data-aos="fade-up" data-aos-delay="200">
            <Heading ourWork="Industry Specialists Commend Our Work" />
            <p data-aos="fade-up" data-aos-delay="300">
              Various platforms acknowledge our work and recognize the value of
              our contributions to the field. Discover the accolades and
              commendations that highlight our commitment to excellence.
            </p>
          </div>
          <div className="img-box">
            {workImages.map((image, index) => (
              <img
                key={index}
                src={image.src}
                alt={image.alt}
                data-aos="zoom-in"
                data-aos-delay={image.delay}
                data-aos-duration="600"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurWork;
