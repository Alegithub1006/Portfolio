import { Subtitle } from "../Subtitle";
import { ContactForm } from "./components/ContactForm";
import { ContactTitle } from "./components/ContactTitle";
import "./styles/Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="container-contact">
      <Subtitle>CONTACT</Subtitle>
      <ContactForm />
    </section>
  );
}
