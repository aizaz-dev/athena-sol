"use client";
import Heading from "../../Heading/Heading";
import "../../Solutions/ExceptionalTeam/ExceptionalTeam.scss";
import AOS from "aos";
import "aos/dist/aos.css";

import React, { useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ExceptionalTeam() {
  // email js
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    // Check if all required fields are filled
    const name = form.current.name.value.trim();
    const email = form.current.email.value.trim();
    const number = form.current.number.value.trim();
    const requirement = form.current.requirement.value.trim();
    const policyAgreement = form.current.policy_agreement.checked;

    if (!name || !email || !number || !requirement || !policyAgreement) {
      toast.error(
        "Please fill all the required fields and agree to the policy"
      );
      return;
    }

    emailjs
      .sendForm(
        // "service_y2pdcte",
        "service_oc97thg",
        // "template_8apx72f",
        "template_9snts6p",
        form.current,
        // "408KsArGkESQKzO2T"
        "PE1A1GHLZJaK1-3Nv"
      )
      .then(
        () => {
          toast.success("Request has been sent");
          form.current.reset();
        },
        (error) => {
          toast.error(`Failed to send request: ${error.text}`);
        }
      );
  };
  //email js
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);

  return (
    <div className="ExceptionalTeam-container">
      <div className="ExceptionalTeam">
        <div className="ExceptionalTeam-content">
          <Heading ExceptionalTeam={"Collaborate with Our Dynamic Team"} />
          <p className="para_1" data-aos="fade-down">
            Unlock the Power of Digital Innovation with Athena Sols. As
            businesses increasingly embrace AI solutions to revolutionize
            operations, Athena Solutions stands ready to propel your projects to
            success. Harness our expertise in Web Development, Chatbot
            Development, Custom Software Development, Browser Extension
            Development, Chromium-Based Browser Development, and Consultation
            and Training to stay ahead of the curve.
          </p>
          <p className="para_2" data-aos="fade-up">
            Our team is adept at navigating vast unstructured data, leveraging
            tools like Pandas and NumPy for seamless AI model training. With a
            focus on data analysis and preprocessing, we ensure that your AI
            projects are executed flawlessly, delivering unparalleled results.
            Experience the Athena Sols advantage and revolutionize your digital
            journey today.
          </p>
          <button className="ExceptionalTeam-btn" data-aos="fade-up">
            Request a Consultation
          </button>
        </div>
        <div className="ExceptionalTeam-Form">
          {/* email tosdtify */}
          <ToastContainer />
          {/* email toatify */}
          <p> Let&apos;s Discuss Your Requirements</p>
          {/* <form className="form" action="#">
            <input className="input" type="text" placeholder="Name" />
            <input className="input" type="text" placeholder="Email" />
            <input className="input" type="number" placeholder="Number" />
            <textarea
              className="input"
              name=""
              id=""
              cols="30"
              rows="4"
              placeholder="Recquirment"
            ></textarea>
            <input type="checkbox" />
            <span>I agree to the Privacy policy and Terms and conditions.</span>
            <button className="form-btn">Schedule a Demo</button>
          </form> */}
          {/* email js  */}
          <form className="form" ref={form} onSubmit={sendEmail} action="#">
            <div className="inputs">
              <div>
                <label htmlFor="#">Name*</label>
                <input
                  className="input"
                  type="text"
                  name="name"
                  placeholder="Name"
                />
              </div>
              <div>
                <label htmlFor="#">Email*</label>
                <input
                  className="input"
                  type="email"
                  name="email"
                  placeholder="Email"
                />
              </div>
              <div>
                <label htmlFor="#">Number*</label>
                <input
                  className="input"
                  type="tel"
                  name="number"
                  placeholder="Number"
                />
              </div>
            </div>
            <label htmlFor="#">Requirement*</label>
            <textarea
              type="text"
              className="input"
              name="requirement"
              cols="30"
              rows="4"
              placeholder="Requirement"
            ></textarea>
            <div className="policy">
              <input type="checkbox" name="policy_agreement" />
              <span>
                I agree to the Privacy policy and Terms and conditions.
              </span>
            </div>
            <div className=" mt-3">
              <input
                className="form-btn"
                type="submit"
                value="Schedule a Demo"
              />
            </div>
            {/* <button className="form-btn">Schedule a Demo</button> */}
          </form>
          {/* eamil js  */}
        </div>
      </div>
    </div>
  );
}

export default ExceptionalTeam;
