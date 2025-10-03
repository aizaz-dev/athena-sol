"use client"
import React, { useEffect } from "react";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Capabilities.scss";

function Capabilities() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);

  const Aidata = [
    {
      id: 1,
      // img: "/health-tech-icon-1.svg",
      img: "/icons_svg/brand-icon-1.svg",
      heading: "Client Value",
      para: "At Athena Sols, our priority is to go above and beyond to deliver tangible value to our clients. We are committed to providing innovative solutions that drive measurable results and foster lasting success for their business.",
    },
    {
      id: 2,
      // img: "/health-tech-icon2.svg",
      img: "/icons_svg/brand-icon-2.svg",
      heading: "People Driven",
      para: "At Athena Sols, we place people at the heart of everything we do. Our commitment extends beyond our employees and customers to encompass the broader community. We prioritize fostering a collaborative and supportive environment where everyone feels valued and empowered to contribute to our collective success.",
    },
    {
      id: 3,
      // img: "/health-tech-icon-3.svg",
      img: "/icons_svg/face-4.svg",
      heading: "Integrity",
      para: "Integrity is the cornerstone of our ethos at Athena Sols. We uphold the highest standards of honesty, transparency, and ethical conduct in all our interactions. By fostering a culture of trust and integrity, we build enduring relationships with our employees, clients, and stakeholders, driving sustainable growth and success.",
    },
    {
      id: 3,
      // img: "/health-tech-icon-3.svg",
      img: "/icons_svg/brand-icon-4.svg",
      heading: "Accountability",
      para: "At Athena Sols, accountability is paramount. We embrace responsibility for our actions and outcomes, fostering a culture of ownership and empowerment among our employees. By holding ourselves and each other accountable for our performance, we ensure transparency, reliability, and excellence in all that we do.",
    },
    {
      id: 3,
      // img: "/health-tech-icon-3.svg",
      img: "/icons_svg/brand-icon-5.svg",
      heading: "Collaboration",
      para: "At Athena Sols, collaboration is the cornerstone of our success. By uniting diverse backgrounds and skill sets, we foster innovation and drive progress toward shared goals. Together, we leverage our collective expertise to deliver exceptional solutions that meet the evolving needs of our clients and exceed their expectations.",
    },
  ];

  const AiData2 = [
    // {
    //   id: 1,
    //   img: "/health-tech-icon-4.svg",
    //   heading: "Enhanced Revenue Streams",
    //   para: "By enabling cutting-edge services like tailored treatment, telemedicine, and remote monitoring, AI and ML can create new revenue streams in the healthcare software industry. ",
    // },
    // {
    //   id: 2,
    //   img: "/health-tech-icon-5.svg",
    //   heading: "Improved Resource Utilization",
    //   para: "AI and ML help optimize resource utilization by predicting service demand and allocating resources efficiently. This results in improved patient care and reduced costs. ",
    // },
    // {
    //   id: 3,
    //   img: "/health-tech-icon-6.svg",
    //   heading: "Competitive Advantage",
    //   para: "Healthcare firms can gain a competitive edge by using AI to offer better services, enhance patient outcomes, and cut costs, boosting market share and profitability. ",
    // },
  ];
  return (
    <div className="SimpleSlider-container_cap">
      <div className="Simple-Slider_cap">
        <Heading capabilities={"Core Values That Drive Our Brand Forward"} />
        <div className="ai_experince-boxes_cap">
          {Aidata.map((data) => {
            return (
              <div
                key={data.id}
                className="ai_experince_card_cap"
                data-aos="fade-up"
              >
                <div className="ai-card-img_cap">
                  <img src={data.img} alt="" />
                </div>
                <div className="ai-card-text_cap">
                  <h3>{data.heading}</h3>
                  <p>{data.para}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* part 2 */}

        {/* <div className="ai_experince-boxes_cap">
          {AiData2.map((data) => {
            return (
              <div key={data.id} className="ai_experince_card_cap">
                <div className="ai-card-img_cap">
                  <img src={data.img} alt="" />
                </div>
                <div className="ai-card-text_cap" data-aos="fade-up">
                  <h3>{data.heading}</h3>
                  <p>{data.para}</p>
                </div>
              </div>
            );
          })}
        </div> */}
      </div>
    </div>
  );
}

export default Capabilities;
