import { useForm } from "../hooks/useForm";
import { Send } from "./Icons";
import "../styles/Form.css";

export default function Contact() {
  const { formData, handleChangeForm, handleSendEmail } = useForm();
  return (
    <section id="contact" className="form-container">
      <header className="form-header">
        <h2>
          Lest <span>conect</span>
        </h2>
        <p>find and buy me a cofee</p>
      </header>
      <form onSubmit={handleSendEmail} className="form">
        <section className="section-form">
          <label htmlFor="name">
            name
            <input
              value={formData.name}
              id="name"
              name="name"
              placeholder="Jhon Doe"
              type="text"
              onChange={handleChangeForm}
            />
          </label>
          <label htmlFor="email">
            email
            <input
              value={formData.email}
              onChange={handleChangeForm}
              id="email"
              name="email"
              placeholder="example@gmail.com"
              type="email"
            />
          </label>
        </section>
        <label htmlFor="subject">
          subname
          <input
            value={formData.subject}
            onChange={handleChangeForm}
            id="subject"
            name="subject"
            placeholder="Project Colaboration"
            type="text"
          />
        </label>
        <label htmlFor="message">
          message
          <textarea
            value={formData.message}
            onChange={handleChangeForm}
            id="message"
            name="message"
            placeholder="Tell me About the project"
          />
        </label>
        <button type="submit" className="form-button">
          send message
          <Send />
        </button>
      </form>
    </section>
  );
}
