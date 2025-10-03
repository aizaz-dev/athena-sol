"use client"
import React, { useEffect, useState } from "react";
import "./Personalize.scss";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import Head from "next/head"; // Import Head for SEO meta tags

const servicesData = [
  {
    title: "Web Development",
    description:
      "Athena Sols specializes in creating sleek and functional web solutions using a blend of JavaScript, React, Next.js, Node.js, and Django. From intuitive user interfaces to robust backend systems, we tailor our development approach to meet your unique requirements. Whether you need a simple landing page or a complex e-commerce platform, our expertise ensures your project is delivered with precision and efficiency.",
    imageUrl: "/ia-new/web.svg",
  },
  {
    title: "Chatbot Development",
    description:
      "Athena Sols harnesses the power of natural language processing and machine learning to create intelligent chatbots that revolutionize how you interact with your audience. From automated customer support to personalized recommendations, our chatbot solutions are designed to enhance user experience and drive business growth. We integrate chatbots seamlessly into your existing platforms, empowering you to provide round-the-clock assistance and generate valuable insights from user interactions.",
    imageUrl: "/ia-new/2-.png",
  },
  {
    title: "Custom Software Development",
    description:
      "With proficiency in C++, Python, and a variety of frameworks, Athena Sols designs and develops custom software applications that streamline your business processes and elevate your digital presence. From enterprise-grade solutions to niche software products, we leverage cutting-edge technologies to bring your vision to life. Our team collaborates closely with you to understand your objectives and deliver software that exceeds your expectations.",
    imageUrl: "/ia-new/custom.svg",
  },
];

function Parsionalize() {
  const [selectedService, setSelectedService] = useState(servicesData[0]);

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

  const handleButtonClick = (service) => {
    setSelectedService(service);
  };

  return (
    <div className="main-container">
      <Head>
        <title>Personalized Digital Solutions | Athena Sols</title>
        <meta
          name="description"
          content="Discover personalized digital solutions from Athena Sols. Explore our expertise in Web Development, Chatbot Development, and Custom Software Development to elevate your digital presence and streamline business processes."
        />
        <meta
          name="keywords"
          content="Personalized Digital Solutions, Web Development, Chatbot Development, Custom Software Development, Athena Sols"
        />
      </Head>
      <div className="main" data-aos="fade-up" data-aos-delay="100">
        <div data-aos="fade-up" data-aos-delay="200">
          <Heading Parsionalize={"Personalized Digital Solutions"} />
        </div>
        <div className="btn" data-aos="fade-up" data-aos-delay="400">
          {servicesData.map((service, index) => (
            <button
              key={service.title}
              onClick={() => handleButtonClick(service)}
              aria-label={`Learn more about ${service.title}`}
              data-aos="zoom-in"
              data-aos-delay={600 + (index * 100)}
              data-aos-duration="500"
            >
              {service.title}
            </button>
          ))}
        </div>
        <div className="textWithPic">
          <div className="text" data-aos="fade-right" data-aos-delay="900">
            <h2>{selectedService.title}</h2>
            <p>{selectedService.description}</p>
            <Link href="/contact">
              <button data-aos="fade-up" data-aos-delay="1100">Book a Demo</button>
            </Link>
          </div>
          <div className="img" data-aos="fade-left" data-aos-delay="1000">
            <img src={selectedService.imageUrl} alt={selectedService.title} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Parsionalize;
