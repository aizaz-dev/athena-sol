"use client";
import React, { useEffect } from "react";
import Heading from "../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";
import "./chatbotexperience.scss";

const ChatbotExperience = () => {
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
            "Customized AI Chatbot Development Services Offered by Athena Sols"
          }
        />
        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/AI-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>AI Chatbot Development Solutions</h3>
              <p>
                We offer end-to-end AI development services, including design,
                development, integration, and support. Our intelligent virtual
                assistants engage users in meaningful conversations 24/7.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-right">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-Design.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Chatbot Design and Development</h3>
              <p>
                We specialize in creating chatbots tailored to your business
                needs. Our team collaborates to understand your brand, goals,
                and challenges, developing chatbots that align with your brand
                personality.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="fade-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Multi-language-Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Multi-language Chatbot Development</h3>
              <p>
                We can develop multilingual chatbots that can converse
                seamlessly in different languages. We provide localized support
                and enhance customer satisfaction across diverse markets.
              </p>
            </div>
          </div>
        </div>

        <div className="ai_experince-boxes">
          <div className="ai_experince_card" data-aos="fade-left">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Chatbot Integration</h3>
              <p>
                Our integration experts ensure smooth chatbot integration across
                websites, apps, and messaging platforms. Our chatbot integration
                services enhance workflow efficiency, providing a platform for
                effortless communication.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-down">
            <div className="ai-card-img">
              <img src="/chatbootdev/Natural-Language.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Natural Language Processing Chatbot Development</h3>
              <p>
                With advanced NLP capabilities, we create AI chatbots that
                understand complex user queries, provide accurate information,
                engage in context-aware interactions, and resolve customer
                issues effectively.
              </p>
            </div>
          </div>
          <div className="ai_experince_card" data-aos="flip-up">
            <div className="ai-card-img">
              <img src="/chatbootdev/Chatbot-.svg" alt="" />
            </div>
            <div className="ai-card-text">
              <h3>Chatbot Maintenance and Support</h3>
              <p>
                Post-deployment, we ensure your chatbots perform optimally
                through regular updates, upgrades, and issue resolution support.
                Our dedicated engineers perform monitoring and troubleshooting
                to optimize performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotExperience;
