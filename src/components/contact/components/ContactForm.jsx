import { useEffect, useState } from "react";
import "../styles/ContactForm.css";
import { SubmitButton } from "./SubmitButton";
import { TextArea } from "./TextArea";
import emailjs from "@emailjs/browser";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  useEffect(() => {
    emailjs.init({
      publicKey: `${import.meta.env.VITE_EMAILJS_USER_ID}`,
    });
  }, []);

  const handleSendEmail = async (e) => {
    e.preventDefault();
    const payload = {
      service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      user_id: import.meta.env.VITE_EMAILJS_USER_ID,
      template_params: {
        name: formData.name,
        email: formData.email,
        title: formData.title,
        message: formData.message,
      },
    };
    try {
      const res = await fetch(import.meta.env.VITE_BASE_URL, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        throw new Error("Error al enviar el email");
      }
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSendEmail} className="container-form">
      <label className="container-form-label">
        Email
        <input
          className="container-form-input"
          type="email"
          name="email"
          value={formData.email}
          required
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </label>

      <label className="container-form-label">
        Message
        <textarea
          className="container-form-input text-area"
          name="message"
          value={formData.message}
          required
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
      </label>

      <SubmitButton>Send</SubmitButton>
      {/* <button className="contact-button-form" type="submit">
        Send
      </button> */}
    </form>
  );
};
