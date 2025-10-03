"use client";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Contact.scss";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    const from_name = form.current.from_name.value.trim();
    const user_last_name = form.current.user_last_name.value.trim();
    const user_phone = form.current.user_phone.value.trim();
    const from_email = form.current.from_email.value.trim();
    const user_country = form.current.user_country.value.trim();
    const user_organization = form.current.user_organization.value.trim();
    const message = form.current.message.value.trim();

    if (
      !from_name ||
      !user_last_name ||
      !user_phone ||
      !from_email ||
      !user_country ||
      !user_organization ||
      !message
    ) {
      toast.error("Please fill all the required fields");
      return;
    }

    emailjs
      .sendForm(
        // "service_fcwp8j8",
        "service_hjneeuw",
        // "template_7shde1z",
        "template_jwwtkvk",
        form.current,
        // "408KsArGkESQKzO2T"
        "W10GOV32COe8szEOa"
      )
      .then(
        () => {
          toast.success("Email has been sent");
          form.current.reset();
        },
        (error) => {
          toast.error(`Failed to send email: ${error.text}`);
        }
      );
  };
  return (
    <div className="bg-color">
      <ToastContainer />
      <div className="contact_us_container">
        <div className="contact_us">
          <form className="form" ref={form} onSubmit={sendEmail} action="#">
            <div className="inputs">
              <div>
                <label htmlFor="#">FirstName*</label>
                <input
                  className="input"
                  type="text"
                  name="from_name"
                  placeholder="FirstName"
                />
              </div>
              <div>
                <label htmlFor="#">Last Name*</label>
                <input
                  className="input"
                  type="text"
                  name="user_last_name"
                  placeholder="Last Name"
                />
              </div>
              <div>
                <label htmlFor="#">Phone*</label>
                <input
                  className="input"
                  type="tel"
                  name="user_phone"
                  placeholder="Phone"
                />
              </div>
              <div>
                <label htmlFor="#">Email*</label>
                <input
                  className="input"
                  type="email"
                  name="from_email"
                  placeholder="Email"
                />
              </div>
              <div>
                <label htmlFor="#">Country*</label>
                <input
                  className="input"
                  type="text"
                  name="user_country"
                  placeholder="Country"
                />
              </div>
              <div>
                <label htmlFor="#">Organization*</label>
                <input
                  className="input"
                  type="text"
                  name="user_organization"
                  placeholder="Organization"
                />
              </div>
            </div>
            <div className=" mt-6">
              <label htmlFor="#">Message*</label>
              <textarea
                className=" mt-3"
                name="message"
                id=""
                cols="30"
                rows="4"
                placeholder="Type Here"
              ></textarea>
            </div>
            <button className="form-btn">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
