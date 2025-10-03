"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import "./chatbotwedevelop.scss";

const ChatbotWedevelop = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);
  return (
    <div className="ai_experince-container">
      <div className="ai-ecperince">
        <Heading ai_experince={"AI Chatbots We Develop"} />
        <p className=" text-light font-sans sm:text-[18px] text-[14px] font-[400] pb-12">
          AI virtual assistants customized for your business. We build
          conversational chatbots using advanced AI, NLP, and ML.
        </p>
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/AI-Chatbot-Enginee.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>AI Chatbot Engineering</h3>
              <p>
                We specialize in designing and developing advanced AI chatbots
                using machine learning, deep learning, and neural networks. Our
                AI chatbots automate tasks, enhance engagement, and drive
                business growth.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/AI-Voice.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>AI Voice Assistant Chatbots</h3>
              <p>
                Our virtual assistant development provides seamless and
                hands-free interactions. Our voice assistants can understand and
                converse with users just like humans, with the help of speech
                recognition, ML, and NLP.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/Medical-AI-chatbots-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Medical AI chatbots</h3>
              <p>
                We develop AI chatbots that provide personalized assistance to
                doctors and patients with clinical workflows and remote
                consultations. Our chatbots enhance patient engagement, improve
                health outcomes, and reduce costs.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/Legal-Chatbots-01.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Legal Chatbots</h3>
              <p>
                Our legal chatbots help law firms and lawyers with client
                interactions, document review, legal research, and automate
                other tasks. Our chatbot provides accessible legal services and
                improves efficiency for both clients and lawyers.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/Social-Media.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Social Media Chatbot Program</h3>
              <p>
                We offer AI chatbots that engage customers and manage customer
                queries across all social media platforms. Enhance your brand
                presence, provide 24/7 support, and boost customer loyalty.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img className="chat_filter_img" src="/chatbootdev/Vision-based.png" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Vision-based chatbots</h3>
              <p>
                We develop next-generation AI-powered chatbots that use computer
                vision and analyze visual inputs for enhanced understanding. Our
                chatbots provide context-aware interactions and deliver
                personalized recommendations.
              </p>
            </div>
          </div>
        </div>
        <Link href="/contact">
          <div className=" flex justify-center">
            <div className="div">
              <button className="px-[24px] py-[12px] bg-secondary  rounded-[3px] font-sans text-[15px] text-white font-[500] ">
                Let&#39;s Chat With Us{" "}
              </button>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ChatbotWedevelop;
