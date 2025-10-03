import React from "react";
import '../ChangeItem/Changing.scss'

function Changing() {
  const dataBox = [
    { id: 1, img:'/changings/ai-icon.webp', name: "AI Development" },
    { id: 1, img:'/service-icon-2.webp', name: "AI Chat GPT Integration" },
    { id: 1, img:'/changings/chatbot-ai.webp', name:"AI Chatbat Development" },
    { id: 1, img:'/service-icon-4.webp', name: "Machine & Deep Learning" },
    { id: 1, img:'/service-icon-5.webp', name: "Computer Version" },
    { id: 1, img:'/service-icon-6.webp', name: "Big Data Analyics" },

  ];
  return (
    <div className="main_cont">
      <div className="data">
        <div className="first-data">
          <h1>Drive Unstoppable Business Success Through AI!</h1>
          <p>
            Stay ahead in the ever-changing technology landscape with our
            exceptional AI Development Services. Our solutions ensure
            competitiveness by future-proofing operations. This keeps businesses
            at the forefront of innovation. With our expertise in machine
            learning and deep learning, we deliver exceptional solutions in NLP,
            computer vision, and predictive analytics. With a steadfast
            commitment to technical excellence, our customer-centric approach
            ensures tailored solutions. Experience the dual advantage of
            enhanced efficiency and significant cost savings with our AI
            Development Solutions. In today’s tech-driven economy, staying
            competitive is crucial. Our AI-based solutions offer a clear pathway
            to success.
          </p>
          <button>Get A Free Quote</button>
        </div>
        
          <div className="box">
           {dataBox.map((item)=>{
            return <div key={item.id} className="cards">
             <div className="card-img">
             <img src={item.img} alt="" />
             </div>
             <div className="card-name">
              {item.name}
             </div>
           
            </div>
           })}
          </div>
        </div>
      </div>
  );
}

export default Changing;
