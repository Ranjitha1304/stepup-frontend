import React, { useState } from "react";
import api from "../api"; // your axios instance (baseURL -> /api/)
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    // name: letters & spaces only, 3-20 chars
    if (!/^[A-Za-z\s]{3,20}$/.test(form.name.trim())) {
      e.name = "Name must be 3–20 letters only.";
    }
    // email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = "Enter a valid email.";
    }
    // phone - exactly 10 digits
    if (!/^\d{10}$/.test(form.phone.trim())) {
      e.phone = "Phone must be exactly 10 digits.";
    }
    // message min 10 chars
    if (form.message.trim().length < 10) {
      e.message = "Message must be at least 10 characters.";
    }
    return e;
  };

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setErrors((s) => ({ ...s, [e.target.name]: null }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setStatus({ text: "", type: "" });
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    setLoading(true);
    try {
      // POST to backend API (Django)
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      };
      const res = await api.post("contact/", payload); // -> /api/contact/
      if (res?.data?.success) {
        setStatus({ text: "Thank you for reaching out! We will contact you soon.", type: "success" });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus({ text: "Unexpected response from server.", type: "error" });
      }
    } catch (err) {
      const msg = err?.response?.data?.error || "Failed to send. Try again later.";
      setStatus({ text: msg, type: "error" });
    } finally {
      setLoading(false);
      // clear message after 4s
      setTimeout(() => setStatus({ text: "", type: "" }), 4000);
    }
  };

  return (
    <main className="contact-page">
      <div className="contact-top">
        <div className="contact-left">
          <h2>Contact Us</h2>

          <div className="spacer" />

          <h3>For Online Orders</h3>
          <p className="small">Inquiry/Complaint</p>
          <p className="phone">9976357250</p>

          <div className="spacer" />

          <h4>Any other queries</h4>
          <p>9976357250</p>
          <p>9976357250</p>
          <p>10 AM - 7:00 PM</p>
          <p>Email: <span className="underline">customercarestepup.in@gmail.com</span></p>
        </div>

        <div className="contact-right">
          
          <img src="/images/contact.png" alt="Contact visual" />
        </div>
      </div>

      <hr className="divider" />

      <section className="enquiry-section">
        <h3>Enquiry Form</h3>

        <form className="enquiry-form" onSubmit={onSubmit} noValidate>
          {/* Name full width */}
          <label className="label">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className={`input ${errors.name ? "invalid" : ""}`}
            placeholder="Enter your name"
          />
          {errors.name && <div className="error">{errors.name}</div>}

          {/* Email + Phone in one row */}
          <div className="row">
            <div className="col">
              <label className="label">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={onChange}
                className={`input ${errors.email ? "invalid" : ""}`}
                placeholder="Enter your email"
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div className="col">
              <label className="label">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                className={`input ${errors.phone ? "invalid" : ""}`}
                placeholder="Enter your phone number"
              />
              {errors.phone && <div className="error">{errors.phone}</div>}
            </div>
          </div>

          {/* Message */}
          <label className="label">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            className={`textarea ${errors.message ? "invalid" : ""}`}
            placeholder="Type your message here..."
          />
          {errors.message && <div className="error">{errors.message}</div>}

          <button type="submit" className="send-btn" disabled={loading}>
            {loading ? "Sending..." : "Send"}
          </button>

          {status.text && (
            <div className={`status ${status.type === "success" ? "success" : "error"}`}>
              {status.text}
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
