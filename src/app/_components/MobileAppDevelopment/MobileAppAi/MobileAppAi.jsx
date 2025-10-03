"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./MobileAppAi.scss";

const MobileAppAi = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);
  return (
    <div className="Ai-chat-container" data-aos="zoom-in-down">
      <div className="ai-chat-box">
        <h2>Top Mobile Development Platform We Use </h2>
        <div className="ai-chat-images">
          <img src="/MobileAppDev/xamarin.svg" alt="" />
          <img className="h-[120px]" src="/MobileAppDev/flutter.svg" alt="" />
          <img src="/MobileAppDev/react-native-1.svg" alt="" />
          <img src="/MobileAppDev/android-studio-icon.svg" alt="" />
          <img src="/MobileAppDev/Xcode.svg" alt="" />
          {/* <img src="/skills-icons/postgresql.svg" alt="" />
          <img src="/skills-icons/nodejs.svg" alt="" />
          <img src="/skills-icons/angular-3.svg" alt="" />
          <img src="/skills-icons/django.svg" alt="" />
          <img src="/skills-icons/javascript.svg" alt="" />
          <img src="/skills-icons/tailwindcss.svg" alt="" /> */}
          {/* <img src="/skills-icons/react-native.svg" alt="" /> */}
          {/* <img src="/skills-icons/c--4.svg" alt="" />
        <img src="/skills-icons/c-1.svg" alt="" />
        <img src="/skills-icons/c.svg" alt="" /> */}
          {/* <img src="/skills-icons/wordpress.svg" alt="" />
          <img className="strapi_img" src="/skills-icons/strapi.svg" alt="" />
          <img className="sanity_img" src="/skills-icons/sanity.svg" alt="" />
          <img className="ghost_img" src="/skills-icons/ghost.svg" alt="" />
          <img src="/skills-icons/contentful.svg" alt="" />
          <img src="/skills-icons/directus.svg" alt="" />
          <img src="/skills-icons/react-m.svg" alt="" />
          <img src="/skills-icons/python-009.svg" alt="" /> */}

          {/* <img src="/React.png" alt="" /> */}
          {/* <img src="/Angular.png" alt="" /> */}
          {/* <img src="/djngo.png" alt="" /> */}
          {/* <img src="/larverl.png" alt="" /> */}
          {/* <img src="/net.png" alt="" /> */}
        </div>
      </div>
    </div>
  );
};

export default MobileAppAi;
