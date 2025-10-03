"use client";
import React, { useRef } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { ImWhatsapp } from "react-icons/im";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import "../Footer/Footer.scss";

function Footer() {
  // email js
  const form = useRef();

  const subscribeNewsletter = (e) => {
    e.preventDefault();

    // Get the email input value
    const email = form.current.email.value.trim();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    emailjs
      .sendForm(
        "service_a5rzs4k", // Replace with your service ID
        "template_d1sh8br", // Replace with your template ID
        form.current,
        "T1fbIhsn2M4evCfDj" // Replace with your user ID
      )
      .then(
        () => {
          toast.success("Subscribed successfully!");
          form.current.reset();
        },
        (error) => {
          toast.error(`Failed to subscribe: ${error.text}`);
        }
      );
  };

  return (
    <div className="main-containe">
      <ToastContainer />
      <div className="footer">
        <div className="box-1">
          {/* <img src={logo} alt="" /> */}
          <Link className="header-container-title" href="/">
            ATHENA SOLS
          </Link>
          <p>Shaping technology for the future</p>
          <div className="social-icon">
            <a
              href="https://www.facebook.com/profile.php?id=61562261049829&mibextid=ZbWKwL"
              target="_blank"
            >
              <FaFacebook className="icon" />
            </a>
            {/* <a href="">
            <FaLinkedin className="icon" />
            </a> */}
            <a
              href="https://www.instagram.com/azaz.dev?igsh=MTVhYTF1b2t5eWxyNQ=="
              target="_blank"
            >
              <FaInstagram className="icon" />
            </a>
            {/* <a href="">
            <ImCross className="icon" />
            </a> */}
            <a href="https://www.youtube.com/@LogicsLab" target="_blank">
              <IoLogoYoutube className="icon" />
            </a>
            <a href="https://wa.me/923073388001" target="_blank">
              <ImWhatsapp className="icon" />
            </a>
          </div>
        </div>

        <div className="services box">
          <h2>Services</h2>
          <ul>
            <li>
              <a href="/services/web-development">Web Development</a>
            </li>
            <li>
              <a href="/services/customized-ai-chatbot-development">
                Chatbot Development
              </a>
            </li>
            <li>
              <a href="/services/custom-software-development">
                Custom Software Development
              </a>
            </li>
            <li>
              <a href="/services/mobile-app-development">
                Mobile App Development
              </a>
            </li>
            <li>
              <a href="/services/browser-extension-development">
                Browser Extension Development
              </a>
            </li>
            <li>
              <a href="/services/chromium-based-browser-development">
                Chromium-Based Browser Development
              </a>
            </li>
            <li>
              <a href="/services/consultation-and-training">
                Consultation and Training
              </a>
            </li>
          </ul>
        </div>
        <div className="services get-touch box">
          <h2>Get in Touch</h2>
          <ul className="">
            <li>
              <a href="#">
                <FaPhoneAlt className="me-[5px]" /> +92344 4923656
              </a>
            </li>
            <li>
              <a href="#">
                <FaPhoneAlt className="me-[5px]" /> +92303 9479656
              </a>
            </li>
            <li>
              <a
                href="mailto:
              	info@athenasols.com
              "
              >
                <MdEmail className="me-[5px]" />
                info@athenasols.com
              </a>
            </li>

            {/* <li>
              <a href="#">Pakistan</a>
            </li>
            <li>
              <a href="#">Processing</a>
            </li> */}
            <li>
              <a href="#">
                <div
                  className=" flex items-start justify-start  
                sm:h-12 xl:h-6 h-4
                 "
                >
                  <FaLocationDot className="me-[5px]" />
                </div>
                <h1>Faisal Market, Bhakkar, Punjab, Pakistan</h1>
              </a>
            </li>
            <li className="">
              <a href="#" className="">
                <div
                  className=" flex items-start justify-start  
                h-12
                "
                >
                  <FaLocationDot className="me-[5px] " />
                </div>
                <h1 className="">
                  92 Broadway Commercial Park View City Lahore, Pakistan
                </h1>
              </a>
            </li>
          </ul>
        </div>
        <div className=" footer-input box">
          {/* <div className="relative">
            <div className="w-[54px] h-[54px] shadow-white bg-white rounded-full fixed bottom-8 right-8 cursor-pointer group">
              <a
                href="https://wa.me/923073388001"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/whts/image_6.4.avif" alt="WhatsApp" />
              </a>
              <span className="absolute w-auto p-2 m-2 min-w-max right-[60px] top-1/2 -translate-y-1/2 rounded-md shadow-md text-white bg-green-500 text-sm font-bold transition-all duration-150 opacity-0 group-hover:opacity-100">
                Join live chat now
              </span>
            </div>
          </div> */}

          <h2>Join Our Newsletter</h2>
          <form className="input" ref={form} onSubmit={subscribeNewsletter}>
            <div className="input">
              <input type="email" name="email" placeholder="Enter your email" />
              {/* <button className=" p-3 text-white" type="submit">
                Submit
              </button> */}
              <button
                className="p-3 text-white text-sm sm:text-base md:text-lg lg:text-[12px] lg:px-1"
                type="submit"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {/* email js  */}
      </div>
    </div>
  );
}

export default Footer;
