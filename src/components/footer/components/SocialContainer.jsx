import { GithubIcon, LinkedinIcon } from "lucide-react";
import { SocialLinkName } from "./Social.linkName";
import { SocialLink } from "./SocialLink";

export const SocialContainer = () => {
  return (
    <div className="social-container">
      <a
        target="_blank"
        href="https://github.com/Alegithub1006"
        className="social-container-element">
        <SocialLink>
          <i class="fab fa-github fa-2x"></i>
        </SocialLink>
        <SocialLinkName>Github</SocialLinkName>
      </a>
      <a
        target="_blank"
        href="https://www.linkedin.com/in/alejandro-gonzalez-468719399?trk=contact-info"
        className="social-container-element">
        <SocialLink>
          <i class="fab fa-linkedin fa-2x"></i>
        </SocialLink>
        <SocialLinkName>Linkelind</SocialLinkName>
      </a>
    </div>
  );
};
