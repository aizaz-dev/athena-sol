"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import "./cahtbotintegrate.scss";

const ChatborIntegrate = () => {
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
          ai_experince={"Integrate Our Chatbots into Different Platforms"}
        />
        <p className=" text-light font-sans sm:text-[18px] text-[14px] font-[400] pb-12 pr-2">
          No matter where your customers are, our AI chatbots can meet their
          needs. We&#39;ve designed our AI chatbots to work seamlessly with a
          wide range of platforms so you can enhance user experiences and
          streamline interactions wherever your customers are.
        </p>
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Websites-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Websites</h3>
              <p>
                Give your website visitors the help they need right when they
                need it. Our chatbot for websites can answer queries, provide
                product information, and help checkout.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/chatbootdev/Social-Media-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Social Media</h3>
              <p>
                Keep your social media followers engaged with our AI-powered AI
                chatbot. It can answer questions, support customers, and even
                run contests and promotions.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/E-commerce-Portals-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>E-commerce Portals</h3>
              <p>
                Make online shopping a breeze for your customers with our AI
                chatbot. It can help them find products, track orders, and
                answer return questions.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img src="/chatbootdev/Android-Applications-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Android Applications</h3>
              <p>
                Enhance your Android app with our AI chatbot. It can provide
                customer support, automate tasks, and personalize user
                experience.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/iOS-Applications-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>iOS Applications</h3>
              <p>
                Our cutting-edge AI chatbot is the perfect addition to your iOS
                app. It can provide 24/7 customer support, answer questions, and
                onboard new users.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Web-Based-Applications-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Web-Based Applications</h3>
              <p>
                Post-deployment, we ensure chatbots perform optimally through
                regular updates, upgrades, and issue resolution support. Our
                dedicated engineers perform monitoring and troubleshooting to
                optimize performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatborIntegrate;
