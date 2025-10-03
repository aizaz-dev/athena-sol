"use client"
import React, { useEffect, useState } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import "./custompersonalise.scss";

const servicesData = [
    {
      title: "Custom Software Development",
      subheading: "Revolutionize Your Business with Custom Application Development Services",
      description:
        "Athena Sols is a leading custom software development company providing bespoke software development services, custom application development services, and tailored software solutions. Our team of dedicated software specialists utilizes a comprehensive development process to design, create, deploy, and maintain customized software solutions and applications for specific users and organizations.",
      imageUrl: "/ia-new/web.svg",
    },
    {
      title: "Mobile App Development",
      subheading: "Premier Mobile App Solutions, Your Top Choice",
      description:
        "Athena Sols, a top-tier mobile app development company, delivers cutting-edge custom solutions. We help ambitious businesses build scalable, user-focused apps that succeed. Our unmatched custom iOS and custom Android app development services, along with our focus on exceptional experiences, make us the premier choice to bring your vision to life. Our app development team collaborates to create custom features, streamline processes for a better user experience, analyze usage patterns for mobile optimization, and deliver actionable insights to refine your mobile strategy. Our mobile application services help unlock your brand's full potential and deliver innovative solutions to gain a competitive edge in today's digital landscape.",
      imageUrl: "/webdevelopmet/mobileapp.svg",
    },
    {
      title: "Custom Web Development",
      subheading: "Revolutionize Your Business With Our Web Development Services",
      description:
        "Athena Sols is a leading web development company that provides custom web development services, custom website development services, and custom web design services. Our team of expert web developers utilizes a comprehensive development process to design, create, deploy, and maintain customized websites and applications for specific users and organizations. Athena Sols focuses on precisely defined requirements for custom website development and off-the-shelf website platforms requiring minor modifications. With a growing global presence, we rapidly expand our web design services and WordPress website development capabilities. We offer a full range of web development agency services, including responsive web design services, website redesign services, and comprehensive web design and development services to meet the specific needs of our clients.",
      imageUrl: "/ia-new/custom.svg",
    },
  ];

function CustomPersonalise() {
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
            <h2>{selectedService.subheading}</h2> 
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

export default CustomPersonalise;