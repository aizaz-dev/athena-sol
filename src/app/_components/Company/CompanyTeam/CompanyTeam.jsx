import React from "react";
import "../../Company/CompanyTeam/CompanyTeam.scss";
import Heading from "../../Heading/Heading";

function CompanyTeam() {
  const CompanyData = [
    {
      id: 1,
      comImg: "irfan-malik-1 (1).webp",
      comName: "Muhammad Irfan",
      comDes: "Founder & CEO",
    },
    {
      id: 2,
      comImg: "team-2.webp",
      comName: "Dr. Sheraz Naseer",
      comDes: "Head of AI Department",
    },
    {
      id: 3,
      comImg: "team-3 (1).webp",
      comName: "Prof. Dr. Javed Iqbal",
      comDes: "SME",
    },
    {
      id: 4,
      comImg: "team-5.webp",
      comName: "Sh. Ahsan Tariq",
      comDes: "COO - MENA Region",
    },
    {
      id: 6,
      comImg: "team-6 (1).webp",
      comName: "Ayaz Qaiser",
      comDes: "CTO",
    },
    {
      id: 7,
      comImg: "tazeen.webp",
      comName: "Dr. Tazeen Rizvi",
      comDes: "Digital Healthcare Director",
    },

    {
      id: 8,
      comImg: "majid-1.webp",
      comName: "Majid Hussain",
      comDes: "Director Operations",
    },
    {
      id: 9,
      comImg: "usama-2.webp",
      comName: "Usama Liaqat",
      comDes: "Technical Project Manager",
    },
    {
      id: 10,
      comImg: "team-7.webp",
      comName: "Waqas Shah",
      comDes: "Digital Marketing Manager",
    },
  ];

  return (
    <div className="bg-color">
      <div className="Company_Team_Container">
        <Heading company="Meet Our Team" />
        <p>
          Our management team at Athena Solutions is comprised of the industry’s
          top data scientists and AI developers.
        </p>
        <div className="Company_Team_Gallery">
          {CompanyData.map((comData) => {
            return (
              <div key={comData.id} className="Compnay_Team_data">
                <div className="compnay_img">
                  <img src={comData.comImg} alt="" />
                </div>
                <h2>{comData.comName}</h2>
                <h4>{comData.comDes}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CompanyTeam;
