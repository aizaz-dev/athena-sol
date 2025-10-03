"use client"
import React, { Component, useState, useEffect } from "react";
import "../SimpleSlider/SimpleSlider.scss";
import AOS from "aos";
import "aos/dist/aos.css";

const industriesData = [
  {
    title: "Technology",
    logo: "/logo-1.svg",
    description:
      "Athena Sols caters to the technology sector by providing cutting-edge software solutions and technical expertise. Whether it's assisting tech startups with product development, collaborating with software companies on innovative projects, or supporting IT firms with custom software solutions, we excel in leveraging our expertise in JavaScript, React, Next.js, Node.js, Django, C++, Python, and more to meet the unique needs of the technology industry. Our team understands the fast-paced nature of the tech sector and is committed to delivering scalable, secure, and future-proof solutions that help our clients stay ahead of the curve.",
  },
  // ... other industry data objects ...
  {
    title: "E-commerce",
    logo: "/logo-3.svg",
    description:
      "In the competitive landscape of e-commerce, Athena Sols stands out by delivering robust and user-friendly e-commerce platforms tailored to the specific needs of online retailers and marketplaces. With expertise in JavaScript, React, Node.js, and more, we design and develop custom solutions that streamline the online shopping experience, from intuitive product browsing to secure payment processing. Our solutions are optimized for performance, scalability, and conversion, helping e-commerce businesses drive revenue and customer satisfaction. Additionally, we integrate advanced features such as AI-powered product recommendations and personalized shopping experiences to enhance engagement and retention.",
  },
  {
    title: "Healthcare",
    logo: "/logo-3.svg",
    description:
      "Athena Sols specializes in developing secure and compliant  software solutions for the healthcare industry, including  electronic medical records (EMR) systems, telemedicine  platforms, and healthcare analytics tools. With a deep  understanding of healthcare regulations and standards, our  team ensures that our solutions meet HIPAA and other industry  requirements while prioritizing patient privacy and data  security. Leveraging technologies such as React, Node.js,  Django, and Python, we create user-friendly and scalable  healthcare applications that empower healthcare providers to  deliver quality care and improve patient outcomes. Our  solutions facilitate seamless communication and collaboration  among healthcare professionals, streamline administrative  tasks, and enhance the overall efficiency of healthcare  delivery.",
  },
  {
    title: "Finance",
    logo: "/logo-3.svg",
    description:
      "Finance is a highly regulated industry where security, compliance, and reliability are paramount. Athena Sols  specializes in developing fintech applications, banking  software, and financial management tools that meet the  rigorous standards of the finance sector. Using technologies such as React, Node.js, Django, and Python, we create robust and secure financial solutions that enable seamless  transactions, real-time data analytics, and personalized  financial services. Our team ensures compliance with industry regulations such as GDPR, PCI DSS, and PSD2, while implementing advanced security measures to protect sensitive financial data. Whether it's building a mobile banking app, a trading platform, or a financial management dashboard, we deliver tailored solutions that empower financial institutions to succeed in today's digital economy.",
  },
  {
    title: "Education",
    logo: "/logo-3.svg",
    description:
      "Athena Sols empowers the education sector with innovative software solutions designed to enhance learning experiences and streamline educational processes. We develop e-learning platforms, educational apps, and interactive learning tools that cater to the diverse needs of students, educators, and institutions. Using technologies such as React, Node.js, Django, and Python, we create user-friendly and engaging educational applications that facilitate remote learning, personalized instruction, and collaboration. Our solutions support multimedia content delivery, assessment and feedback mechanisms, and analytics dashboards to track student progress and performance. Whether it's building a virtual classroom platform, a gamified learning app, or a content management system for educational resources, we leverage our expertise to empower educators and learners in the digital age.",
  },
  {
    title: "Retail",
    logo: "/logo-3.svg",
    description:
      "Athena Sols offers comprehensive software solutions for the retail industry, helping businesses optimize their operations, enhance customer experiences, and drive sales growth. We develop omnichannel retail platforms, inventory management systems, and customer engagement tools that enable retailers to connect with customers across online and offline channels. Leveraging technologies such as JavaScript, React, Node.js, Django, and Python, we create scalable and customizable retail solutions that streamline product management, order fulfillment, and customer service. Our solutions support features such as product recommendations, personalized offers, and loyalty programs to drive customer engagement and retention. Whether it's building a mobile shopping app, a point-of-sale (POS) system, or a customer relationship management (CRM) platform, we tailor our solutions to meet the unique needs of retail businesses and help them succeed in a competitive market.",
  },
  {
    title: "Travel and Hospitality",
    logo: "/logo-3.svg",
    description:
      "Athena Sols specializes in providing software solutions for the travel and hospitality industry, helping businesses enhance guest experiences, streamline operations, and drive revenue growth. We develop booking platforms, reservation systems, and customer service tools that enable hotels, airlines, and travel agencies to deliver personalized and seamless experiences to their guests. Leveraging technologies such as JavaScript, React, Node.js, Django, and Python, we create user-friendly and scalable solutions that support features such as online booking, itinerary management, and concierge services. Our solutions integrate with third-party APIs for travel services, payment gateways, and CRM systems to provide a unified experience for travelers and hospitality providers. Whether it's building a hotel booking website, a mobile travel app, or a tour management platform, we leverage our expertise to help businesses in the travel and hospitality industry thrive in a digital-first world.",
  },
  {
    title: "Media and Entertainment",
    logo: "/logo-3.svg",
    description:
      "Athena Sols provides software solutions for the media andentertainment industry, helping businesses create, manage, anddistribute digital content to audiences worldwide. We developcontent management systems (CMS), streaming platforms, andpersonalized recommendation engines that enable mediacompanies, content creators, and broadcasters to deliver engaging and immersive experiences across multiple channels and devices. Leveraging technologies such as JavaScript, React, Node.js, Django, and Python, we create scalable and customizable solutions that support features such as content publishing, video streaming, and audience segmentation. Our solutions integrate with social media platforms, advertising networks, and analytics tools to enable content monetization and audience engagement. Whether it's building a video-on-demand (VOD) platform, a live streaming app, or a content distribution network (CDN), we leverage our expertise to help media and entertainment businesses succeed in a digital-first world.",
  },

  {
    title: "Non-profit and Government",
    logo: "/logo-3.svg",
    description:
      "Athena Sols offers software solutions for non-profit organizations and government agencies, helping them streamline operations, engage stakeholders, and achieve their missions more effectively. We develop custom software applications, fundraising platforms, and advocacy tools that enable non-profits and government agencies to connect with donors, volunteers, and constituents. Leveraging technologies such as JavaScript, React, Node.js, Django, and Python, we create user-friendly and scalable solutions that support features such as donation processing, event management, and constituent relationship management (CRM). Our solutions integrate with social media platforms, email marketing tools, and donor management systems to enable targeted outreach and communication. Whether it's building a crowdfunding platform, a volunteer management system, or a government transparency portal, we leverage our expertise to help non-profits and government agencies leverage the power of technology to drive social impact and civic engagement.",
  },
];

export default class SimpleSlider extends Component {
  componentDidMount() {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }

  render() {
    return (
      <div className="SimpleSlider-container">
        <div className="Simple-Slider">
          <div data-aos="fade-up" data-aos-delay="200">
            <h2 className="title3">Industries We Serve</h2>
          </div>
          <div className="ai_experince-boxes_ind">
            {industriesData.map((industry, index) => (
              <div 
                className="ai_experince_card_ind" 
                key={industry.title}
                data-aos="fade-up" 
                data-aos-delay={300 + (index * 100)}
              >
                <div className="ai-card-img_ind_ser">
                  <img className="img_ind_ser" src={industry.logo} alt={industry.title} />
                </div>
                <div className="ai-card-text_ind">
                  <h3 className="h3_ind">{industry.title}</h3>
                  <DescriptionWithReadMore
                    text={industry.description}
                    initialVisibleLength={150}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

const DescriptionWithReadMore = ({ text, initialVisibleLength }) => {
  const [isReadMore, setIsReadMore] = useState(false);

  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };

  const visibleText = isReadMore
    ? text
    : text.substring(0, initialVisibleLength) + "...";

  return (
    <div>
      <p className="p_ind">{visibleText}</p>
      {text.length > initialVisibleLength && (
        <button className="read-more-btn" onClick={toggleReadMore}>
          {isReadMore ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
};
