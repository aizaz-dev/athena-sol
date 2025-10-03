import React from "react";
import "./customslider.scss";

const industriesData = [
    {
      title: "Efficient",
      logo: "/cutomdev/Team-Efficiency.png",
      description:
        "Our streamlined development approach enhances the entire software development lifecycle. This ensures we efficiently deliver high-performing, robust custom solutions on time and within the designated budget for optimal cost-effectiveness and productivity.",
    },
    {
      title: "Versatile",
      logo: "/cutomdev/Responsive-Design-1.png",
      description:
        "Leverage our extensive experience and flexible full-stack development skills to create feature-rich, versatile applications and solutions tailored precisely to your organization's unique needs, business model, goals, and evolving technological requirements.",
    },
    {
      title: "Cost-Effective",
      logo: "/cutomdev/Budget.png",
      description:
        "Enjoy significant long-term cost savings with custom applications designed by our experts to streamline operations and boost efficiency. This maximizes your return on investment through optimized workflow management and reduced total cost of ownership.",
    },
    {
      title: "Boost Your Business",
      logo: "/cutomdev/Boost.png",
      description:
        "Skyrocket growth by leveraging data-driven digital solutions tailored precisely to meet evolving business needs. Gain real-time business intelligence and a competitive edge through applications engineered to maximize revenue, streamline processes, and expand operations.",
    },
  
  ];

const CustomSlider = () => {
  return (
    <div className="SimpleSlider-container">
    <div className="Simple-Slider">
      <h2 className="title3">Our Custom Application Development Features</h2>
      <div className="ai_experince-boxes_ind">
        {industriesData.map((industry) => (
          <div className="ai_experince_card_ind" key={industry.title}>
            <div className="ai-card-img_ind">
              <img className="img_ind" src={industry.logo} alt="" />
            </div>
            <div className="ai-card-text_ind">
              <h3 className="h3_ind">{industry.title}</h3>
              {/* <DescriptionWithReadMore
                text={industry.description}
                initialVisibleLength={150} // Adjust this value to control the initial description length
              /> */}
              <p>
                {industry.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default CustomSlider