"use client"
import React from "react";
import Heading from "../../Heading/Heading";
import "./Xeven.scss";

function Xeven() {
  const xevenitems = [
    {
      id: 1,
      img: "/why_choose/why-choose-icon.svg",
      h3: "Proven Track Record ",
      p: "Our team is committed to going above and beyond your expectations and making sure that you are completely satisfied.",
    },
    {
      id: 2,
      img: "/why_choose/why-choose-icon-2.svg",
      h3: "Industry Specific Expertise ",
      p: "We efficiently produce outstanding results as we have a thorough understanding of the particular standards and requirements of your industry.",
    },
    {
      id: 3,
      img: "/why_choose/why-choose-icon-3.svg",
      h3: "Skilled Staff",
      p: "At Xeven Solutions, our group of specialized and business experts are outfitted with profound skill, inventive thoughts, and an assurance to make progress.",
    },
  ];

  const xevenitems2 = [
    {
      id: 1,
      img: "/why_choose/why-choose-icon-4.svg",
      h3: "Global Expansion",
      p: "We have a global presence across UK, USA and UAE, enabling us to provide digital excellence with the required agility and promptness for your organization.",
    },
    {
      id: 2,
      img: "/why_choose/why-choose-icon-5.svg",
      h3: "On-Time Delivery",
      p: "Our teams are committed to delivering the exact range of products & services we pledged, within the specified timeframe, without any compromise on precision.",
    },
    {
      id: 3,
      img: "/why_choose/why-choose-icon-6.svg",
      h3: "Premium Value",
      p: "Our various hiring models, including dedicated teams, fixed-price projects, & hourly rates, provide clients with flexible options while delivering premium value.",
    },
  ];
  return (

    <div className="bg-color">
    <div className="xseven_main_container">
      <Heading xseven="Why Choose Athena Solutions" />
      <div className="xseven_box">
        <div className="box_one">
          {/* box-1 */}
          {xevenitems.map((item) => {
            return (
              <div key={item.id} className="xeven_card">
                <div className="img">
                  <img src={item.img} alt="" />
                </div>
                <div className="text-data">
                  <h3>{item.h3}</h3>
                  <p>{item.p}</p>
                </div>
              </div>
            );
          })}
        </div>
        {/* box-2 */}
        {/* <div className="box_two">
          <div className="img">
            <img src="/about-page.webp" alt="" />
          </div>
        </div> */}
        {/* box-3 */}
        <div className="box_one box_three">
          {xevenitems2.map((item) => {
            return (
              <div key={item.id} className="xeven_card">
                <div className="img">
                  <img src={item.img} alt="" />
                </div>
                <div className="text-data">
                  <h3>{item.h3}</h3>
                  <p>{item.p}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    </div>
  );
}

export default Xeven;
