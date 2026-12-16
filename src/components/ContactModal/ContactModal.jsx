import React, { useEffect, useState } from "react";
import "./ContactModal.css";
import logo from "../../assets/LOGOKR.svg";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwIhRhjvtrs_Z3_je7pfuPeEz9c5ZIl-aoCDj7nSrAIU-pOrcxtugASgp1kLXX_AU_tOQ/exec";

// "https://script.google.com/macros/s/AKfycbwIhRhjvtrs_Z3_je7pfuPeEz9c5ZIl-aoCDj7nSrAIU-pOrcxtugASgp1kLXX_AU_tOQ/exec";

const initialForm = {
  name: "",
  mobile: "",
  location: "",
  propertySize: "Other",
};

const propertySizes = ["2 BHK", "3 BHK", "4 BHK", "5+ BHK/Villa", "Other"];

export default function ContactModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape" && !loading) {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    if (loading) return;

    onClose();
    setMessage("");
    setSuccess(false);
    setForm(initialForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          location: form.location.trim(),
          propertySize: form.propertySize,
        }),
      });

      // no-cors cannot confirm server-side delivery.
      setSuccess(true);
      setMessage("Thank you! Our design team will contact you soon.");

      setForm(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);

      setMessage("Unable to submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="contact-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <section
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        {/* Close Button */}
        <button
          type="button"
          className="contact-modal-close"
          onClick={handleClose}
          disabled={loading}
          aria-label="Close contact form"
        >
          ×
        </button>

        {/* Logo */}
        <div className="contact-brand">
          <img src={logo} alt="KR" className="brand-icon" />

          {/* <svg
            className="brand-icon"
            viewBox="0 0 120 90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 40 L59 5 L108 40"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinejoin="miter"
            />
            <path
              d="M23 37 L23 82 L107 82"
              stroke="currentColor"
              strokeWidth="10"
            />
            <path d="M48 22 L82 53" stroke="currentColor" strokeWidth="10" />
            <path
              d="M45 52 H55 V63 H45 Z M65 52 H75 V63 H65 Z"
              fill="currentColor"
            />
            <path
              d="M45 69 H55 V79 H45 Z M65 69 H75 V79 H65 Z"
              fill="currentColor"
            />
          </svg>

          <div className="brand-text">
            <h1>KR INTERIOR</h1>
            <div className="brand-subtitle">
              <span></span>
              DESIGNS
              <span></span>
            </div>
          </div> */}
        </div>

        {/* Heading */}
        <div className="contact-modal-heading">
          <h2 id="contact-modal-title">Plan Your Dream Interiors with Us</h2>

          <div className="heading-divider">
            <span></span>
            <i></i>
            <span></span>
          </div>

          <p>
            Tell us about your space, and our design team will get in touch with
            a customised quote and the next steps.
          </p>
        </div>

        {/* Benefits */}
        <div className="contact-benefits">
          <div className="benefit-item">
            <span className="benefit-icon">✎</span>
            <span>Personalised Designs</span>
          </div>

          <div className="benefit-item">
            <span className="benefit-icon">▥</span>
            <span>In-house Production</span>
          </div>

          <div className="benefit-item">
            <span className="benefit-icon">♧</span>
            <span>Reliable Execution</span>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`contact-form-message ${
              success ? "is-success" : "is-error"
            }`}
            role="status"
          >
            {message}
          </div>
        )}

        {!success && (
          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="contact-field">
              <label htmlFor="contact-name">
                FULL NAME <span>*</span>
              </label>

              <div className="contact-input-wrapper">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21 C4 15 8 13 12 13 S20 15 20 21" />
                </svg>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="contact-field">
              <label htmlFor="contact-mobile">
                PHONE NUMBER <span>*</span>
              </label>

              <div className="contact-phone-wrapper">
                <div className="contact-country">
                  <span className="india-flag" aria-label="India">
                    +91
                  </span>
                </div>

                <input
                  id="contact-mobile"
                  name="mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  autoComplete="tel-national"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                />
              </div>
            </div>

            {/* Project Location */}
            <div className="contact-field">
              <label htmlFor="contact-location">
                PROJECT LOCATION <span>*</span>
              </label>

              <div className="contact-input-wrapper">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10 C20 16 12 23 12 23 S4 16 4 10 A8 8 0 1 1 20 10Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <input
                  id="contact-location"
                  name="location"
                  type="text"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter your project location"
                  autoComplete="address-level2"
                  maxLength={200}
                  required
                />
              </div>
            </div>

            {/* Property Size */}

            {/* Property Size */}
            <fieldset className="contact-property">
              <legend>
                WHAT IS THE SIZE OF THE PROPERTY? <span>*</span>
              </legend>

              <div className="contact-radio-options">
                {[
                  "2 BHK",
                  "3 BHK",
                  "4 BHK",
                  "5+ BHK/Villa/Penthouse",
                  "Other",
                ].map((size) => (
                  <label
                    className={`contact-radio-option ${
                      form.propertySize === size ? "selected" : ""
                    }`}
                    key={size}
                  >
                    <input
                      type="radio"
                      name="propertySize"
                      value={size}
                      checked={form.propertySize === size}
                      onChange={handleChange}
                      required
                    />

                    {/* <span className="custom-radio"></span> */}
                    <span className="radio-label">{size}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Submit */}
            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {/* <span className="estimate-icon">▣</span>
              <span className="estimate-divider"></span> */}
              <span>{loading ? "Sending..." : "Get free estimate"}</span>
            </button>
          </form>
        )}

        {success && (
          <button
            type="button"
            className="contact-submit-btn"
            onClick={handleClose}
          >
            CLOSE
          </button>
        )}
      </section>
    </div>
  );
}
