import React from "react";
// import techImg from "/HTML-CSS.jpg";
import "../Technology/Technology.scss";
import Heading from "../../Heading/Heading";

function Technology() {
  return (
    <div>
      <div className="main-Technology">
        <div className="Tech-Text">
          <Heading
            Technology={"Industry Applications of Emerging Technologies"}
          />
          <p>
            Athena Solutions partners with various industries. It provides
            customized AI solutions and delivers tangible business benefits.
          </p>
        </div>
        <div className="tech-img">
          <img src="/HTML-CSS.jpg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Technology;
