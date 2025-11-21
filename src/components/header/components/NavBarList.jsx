import { Link } from "./Link";
import "../styles/NavBarList.css";
import { Logo } from "./Logo";
import {
  BadgeInfo,
  Brain,
  BrainCircuit,
  FileText,
  FolderKanban,
  Mail,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";

export const NavBarList = () => {
  return (
    <ul className="navbar-list">
      {/* <Logo /> */}
      <li className="navbar-list-element">
        <a className="navbar-list-element-link" href="#about">
          <User strokeWidth={3} className="navbar-list-element-icon" />
          <Link className="link-element" label="ABOUT" />
        </a>
      </li>
      <li className="navbar-list-element">
        <a className="navbar-list-element-link" href="#skills">
          <Brain strokeWidth={3} className="navbar-list-element-icon" />
          <Link className="link-element" label="SKILLS" />
        </a>
      </li>
      <li className="navbar-list-element">
        <a className="navbar-list-element-link" href="#project">
          <FolderKanban strokeWidth={3} className="navbar-list-element-icon" />
          <Link className="link-element" label="PROJECTS" />
        </a>
      </li>
      {/* <li className="navbar-list-element">
        <a className="navbar-list-element-link" href="#">
          <FileText strokeWidth={3} className="navbar-list-element-icon" />
          <Link className="link-element" label="CV" />
        </a>
      </li> */}
      <li id="navbar-contact-button" className="navbar-list-element">
        <a className="navbar-list-element-link" href="#contact">
          <Mail
            strokeWidth={3}
            id="contact-icon"
            className="navbar-list-element-icon"
          />
          <Link
            id="contact-text"
            className="link-element"
            label="CONTACT"
            href="#"
          />
        </a>
      </li>
    </ul>
  );
};
