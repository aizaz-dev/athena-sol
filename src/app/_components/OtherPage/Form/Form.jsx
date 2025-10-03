"use client";
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import "./Form.scss";

const Form = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
    saveInfo: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, comment } = formData;

    if (!name.trim() || !email.trim() || !comment.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Send email using EmailJS
    emailjs
      .sendForm(
        // Replace with your service ID, template ID, and public key
        "service_hjneeuw",
        "template_jwwtkvk",
        form.current,
        "PE1A1GHLZJaK1-3Nv"
      )
      .then(
        () => {
          toast.success("Comment submitted successfully");
          setFormData({
            name: "",
            email: "",
            comment: "",
            saveInfo: false,
          });
        },
        (error) => {
          toast.error(`Failed to submit comment: ${error.text}`);
        }
      );
  };

  return (
    <form ref={form} onSubmit={handleSubmit} className="comment-form" id="comment-form">
      <ToastContainer />
      <div className="form-section">
        <h2 className="form-title">
          LEAVE A COMMENT
        </h2>
        <p className="form-subtitle">
          Your email address will not be published.
        </p>
        <label
          htmlFor="comment"
          className="form-label"
        >
          Comment <span className="required">*</span>
        </label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          className="form-textarea"
          rows="4"
          cols="50"
          placeholder="Share your thoughts about this article..."
          required
        ></textarea>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label
            htmlFor="name"
            className="form-label"
          >
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            placeholder="Your Name"
            required
          />
        </div>
        <div className="form-field">
          <label
            htmlFor="email"
            className="form-label"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            placeholder="Your Email"
            required
          />
        </div>
      </div>

      <div className="form-section">
        <label className="checkbox-container">
          <input
            type="checkbox"
            name="saveInfo"
            checked={formData.saveInfo}
            onChange={handleChange}
            className="form-checkbox"
          />
          <Link href={"#"} className="checkbox-label">
            Save my name, email, and website in this browser for the next time I
            comment.
          </Link>
        </label>
      </div>

      <button
        type="submit"
        className="form-submit-btn"
      >
        Post Comment
      </button>
    </form>
  );
};

export default Form;
