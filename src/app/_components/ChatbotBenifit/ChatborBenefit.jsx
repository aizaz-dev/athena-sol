"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import "./chatbotbenefit.scss";

const ChatborBenefit = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading
          ai_experince={
            "How Does Athena Sols, a Premier AI Chatbot Development Company, Benefit Your Business?"
          }
        />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Cost-Savings-01-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Cost Savings</h3>
              <p>
                Our AI Chatbots act as virtual assistants, automating repetitive
                tasks that would otherwise require human intervention. This
                automation translates into significant cost savings, as chatbots
                don&#39;t demand salaries or benefits.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Increased-Efficiency-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Increased Efficiency</h3>
              <p>
                Chatbots provide 24/7 support, handling common inquiries and
                resolving issues promptly. This efficient response reduces
                customer wait times, enhances customer satisfaction, and frees
                human agents to focus on more complex matters.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Data-Driven-Insights-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Data-Driven Insights</h3>
              <p>
                Chatbots collect valuable customer data, providing insights into
                their preferences, needs, and behaviors. This data empowers
                businesses to make informed decisions, personalize customer
                experiences, and optimize marketing strategies.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Competitive-Advantage-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Competitive Advantage</h3>
              <p>
                Implementing chatbots demonstrates a commitment to innovation
                and customer-centricity. This dedication sets your business
                apart from competitors, attracting new customers and fostering
                brand loyalty.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Enhanced-User-Engagement-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Enhanced User Engagement</h3>
              <p>
                Chatbots create engaging interactions, keeping users interested
                and extending their time on your website or messaging platform.
                This engagement fosters stronger customer relationships and
                increases conversion rates.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img className="cahtbot_img_fil" src="/chatbootdev/Enhanced-User-Engagement-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Scalability and Adaptability</h3>
              <p>
                At Athena Sols, we build scalable AI chatbots that adapt to your
                business growth. Our chatbots ensure seamless integration with
                evolving technologies, keeping your business at the forefront of
                innovation.
              </p>
            </div>
          </div>
        </div>
        <Link href="/contact">
          <div className=" flex justify-center">
            <div className="div">
              <button className="px-[24px] py-[12px] bg-secondary rounded-[3px] font-sans text-[15px] text-white font-[500]">
                Let&#39;s Connect
              </button>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ChatborBenefit;
