"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import "./chatborchoose.scss";

const ChatbotChoose = () => {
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
            "Why Choose Athena Sols for Custom AI Chatbot Development Services?"
          }
        />
        <div className="ai_experince-boxes_choose">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img
                src="/chatbootdev/Experts-in-Chatbot-Development-01-1.svg"
                alt=""
              />
            </div>
            <div className="ai-card-text">
              <h3>Experts in Chatbot Development</h3>
              <p>
                Athena Sols has built numerous powerful chatbots with a talented
                team and a track record of proven success. Our custom AI chatbot
                solutions are designed to meet each client&#39;s unique goals.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img
                src="/chatbootdev/Experience-in-Diverse-Chatbots-01-1.svg"
                alt=""
              />
            </div>
            <div className="ai-card-text">
              <h3>Experience in Diverse Chatbots</h3>
              <p>
                We have created many AI bots for customer service, e-commerce,
                healthcare, and more. We have a track record of fulfilling
                diverse industry needs.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img
                src="/chatbootdev/Advanced-Technologies-for-Smarter-Chatbots-01-1.svg"
                alt=""
              />
            </div>
            <div className="ai-card-text">
              <h3>Advanced Technologies for Smarter Chatbots</h3>
              <p>
                By leveraging Natural Language Processing and Machine Learning,
                our AI chatbots understand users and engage in smooth, natural
                conversations.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img
                src="/chatbootdev/Customized-Chatbot-Solutions-01-1.svg"
                alt=""
              />
            </div>
            <div className="ai-card-text">
              <h3>Customized Chatbot Solutions</h3>
              <p>
                Each AI chatbot is explicitly developed to align with a client&#39;s
                business, brand, and audience, whether the goal is support,
                sales, or enhancing customer satisfaction.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img
                src="/chatbootdev/Scalable-Chatbots-for-Future-Growth-01-1.svg"
                alt=""
              />
            </div>
            <div className="ai-card-text">
              <h3>Scalable Chatbots for Future Growth</h3>
              <p>
                Our AI chatbots are designed to scale with your business,
                maintaining effectiveness and efficiency while future-proofing
                your digital systems.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Security-is-Our-Priority-01.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Security is Our Priority</h3>
              <p>
                We prioritize user privacy and data protection, ensuring our
                chatbots are compliant with HIPAA and other data privacy
                regulations, adhering to the highest standards of
                confidentiality, integrity, and availability (CIA).
              </p>
            </div>
          </div>
        </div>
        <Link href="/contact">
          <div className=" flex justify-center py-8">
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

export default ChatbotChoose;
