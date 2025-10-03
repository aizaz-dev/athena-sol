import React from "react";
import mubiser from "/mubiser.png";
import Haris from "/haris.png";
import nabeeha from "/nabeeha.png";
import Heading from "../../Heading/Heading";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function TeamMembers() {
  const data = [
    {
      img: mubiser,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Haris,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: nabeeha,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: nabeeha,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: mubiser,
      h6: "Irfan Malik",
      p: "Founder & Seo",
    },
    {
      img: Haris,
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
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div>
      <div className="main-conainer">
        <Heading OurTeam={"Meet Our Management Team"} />
        <Slider {...settings}>
          {data.map((i, id) => {
            return (
              <div key={id} className="team">
                <div className="card">
                  <img src={i.img} alt="" />
                  <div className="card-text">
                    <h6>{i.h6}</h6>
                    <p>{i.p}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
}

export default TeamMembers;
