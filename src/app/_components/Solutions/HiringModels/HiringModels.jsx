import React from "react";
import Heading from "../../Heading/Heading";
import "../../Solutions/HiringModels/HiringModels.scss";

function HiringModels() {
  const Hiringdata = [
    {
      id: 1,
      img: "/Dedicated-Team.png",
      cardText: "Dedicated Team ",
      list1: "Full-time commitment ",
      list2: "  Enhanced control ",
      list3: " Long-term commitmen ",
      list4: " Higher costs",
      list5: " Strategic investment ",
    },
    {
      id: 2,
      img: "/Individual-Hiring.png",
      cardText: "Individual Hiring ",
      list1: "Full-time commitment ",
      list2: "  Enhanced control ",
      list3: " Long-term commitmen ",
      list4: " Higher costs",
      list5: " Strategic investment ",
    },
    {
      id: 3,
      img: "/Project-Outsourcing.png",
      cardText: "Project Outsourcing ",
      list1: "Full-time commitment ",
      list2: "  Enhanced control ",
      list3: " Long-term commitmen ",
      list4: " Higher costs",
      list5: " Strategic investment ",
    },
  ];
  return (
    <div>
      <div className="HiringModels-container">
        <div className="ai-ecperince">
          <Heading HiringModel={"Hiring Models "} />
          <div className="HiringModels-boxes">
            {Hiringdata.map((data, key) => {
              return (
                <div key={key} className="HiringModels_card">
                  <div key={data.id} className="ai-card-img">
                    <img src={data.img} alt="" />
                  </div>
                  <div className="ai-card-text">
                    <h3>{data.cardText}</h3>
                    <ul className="list">
                      <li>{data.list1}</li>
                      <li>{data.list2}</li>
                      <li>{data.list3}</li>
                      <li>{data.list4}</li>
                      <li>{data.list5}</li>
                    </ul>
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

export default HiringModels;
