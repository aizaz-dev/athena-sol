"use client";
import React, { useEffect } from "react";
import "./cahtbotexcel.scss";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

const ChatbotExcel = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_deveolpment-container">
      <div className="ai-deveolpment-items">
        <div className="ai-deveolpment-text">
          <div className="ai_para" data-aos="fade-up">
            <h2>AI Models Leveraged by Our Specialists</h2>
            <p>
              As the Chatbot market grows, more businesses are realizing the
              benefits of using chatbots. The ease of automation and AI-powered
              customer service solutions has led to a surge in chatbot use
              across industries. Businesses are integrating AI chatbot solutions
              into their operations to enhance overall efficiency. Xeven
              Solutions is dedicated to revolutionizing customer interactions
              with chatbot development services. Whether in e-commerce or
              customer service, our chatbots automate tasks, offer real-time
              support, and create personalized experiences. Maintain a
              competitive edge in the digital landscape with our adaptable,
              smart, and ready-to-deploy conversational chatbot solutions. Trust
              us as your AI Chatbot Development Company to enhance customer
              engagement and optimize operational efficiency.
            </p>
            <Link href="/contact">
              <button>Schedule a Demo</button>
            </Link>
          </div>
          <div className="ai-deveolpment-img" data-aos="fade-down">
            <img src="/ia-new/2-.png" alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotExcel;
