"use client";
import React, { useEffect } from "react";
import "../AiChat/AiChat.scss";
import AOS from "aos";
import "aos/dist/aos.css";

function AiChat() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  return (
    <div className="Ai-chat-container">
      <div className="ai-chat-box">
        <div data-aos="fade-up" data-aos-delay="200">
          <h2>Our Skills</h2>
        </div>
        <div className="ai-chat-images" data-aos="fade-up" data-aos-delay="400">
          <img src="/skills-icons/next-js.svg" alt="Next.js" />
          <img src="/skills-icons/mongodb.svg" alt="MongoDB" />
          <img src="/skills-icons/vitejs.svg" alt="Vite.js" />
          <img src="/skills-icons/vue-9.svg" alt="Vue.js" />
          <img src="/skills-icons/mysql-3.svg" alt="MySQL" />
          <img src="/skills-icons/postgresql.svg" alt="PostgreSQL" />
          <img src="/skills-icons/nodejs.svg" alt="Node.js" />
          <img src="/skills-icons/angular-3.svg" alt="Angular" />
          <img src="/skills-icons/django.svg" alt="Django" />
          <img src="/skills-icons/javascript.svg" alt="JavaScript" />
          <img src="/skills-icons/tailwindcss.svg" alt="Tailwind CSS" />
          <img src="/skills-icons/react-native.svg" alt="React Native" />
          <img src="/skills-icons/c--4.svg" alt="C++" />
          <img src="/skills-icons/c-1.svg" alt="C" />
          <img src="/skills-icons/c.svg" alt="C#" />
          <img src="/skills-icons/wordpress.svg" alt="WordPress" />
          <img className="strapi_img" src="/skills-icons/strapi.svg" alt="Strapi" />
          <img className="sanity_img" src="/skills-icons/sanity.svg" alt="Sanity" />
          <img className="ghost_img" src="/skills-icons/ghost.svg" alt="Ghost" />
          <img src="/skills-icons/contentful.svg" alt="Contentful" />
          <img src="/skills-icons/directus.svg" alt="Directus" />
          <img src="/skills-icons/react-m.svg" alt="React" />
          <img src="/skills-icons/python-009.svg" alt="Python" />
        </div>
      </div>
    </div>
  );
}

export default AiChat;
