import React from "react";
import Team_2 from "/team-3.webp";
import Team_3 from "/team-6.webp";
import "../OurTeam/OurTeam.scss";
import Heading from "../../Heading/Heading";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function OurTeam() {
  const data = [
    {
      img: "/irfan-malik-1.webp",
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Team_2,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Team_3,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: "/irfan-malik-1.webp",
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Team_2,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Team_3,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
    ],
  };

  return (
    <div className="main-conainer">
      <Heading myteam="Meet Athena Solutions Leadership" />
      <Slider {...settings}>
        {data.map((team, key) => {
          return (
            <div key={key} className="team">
              <div className="card">
                <img src={team.img} alt="" />
                <h6>{team.h6}</h6>
                <p>{team.p}</p>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
}

export default OurTeam;
