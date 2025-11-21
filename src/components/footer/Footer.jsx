import { Github } from "lucide-react";
import { SocialLink } from "./components/SocialLink";
import "./styles/Footer.css";
import { SocialContainer } from "./components/SocialContainer";

export default function Footer() {
  return (
    <div className="container-footer">
      <SocialContainer />
    </div>
  );
}
