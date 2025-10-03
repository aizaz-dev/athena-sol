import React from "react";
import techImg from "/public/HTML-CSS.jpg";
import "../Technologies/Technology.scss";

function Technology() {
  return (
    <div>
      <div className="main-Technology">
        <div className="Tech-Text">
          <h1>Industry Applications of Emerging Technologies</h1>
          <p>
            Athena Solutions partners with various industries. It provides
            customized AI solutions and delivers tangible business benefits.
          </p>
        </div>
        <div className="tech-img">
          <img src={techImg} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Technology;
