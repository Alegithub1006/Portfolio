import { useId } from "react";
import { Close, Download, Menu } from "./Icons";
import "../styles/NavBar.css";

export default function NavBar() {
  const menuCheckboxId = useId();
  return (
    <nav className="nav-bar">
      <div className="logo mobile">
        <div className="logo-container">
          <img src="/logo.png" alt="logo" width={48} height={48} />
        </div>{" "}
        <span className="logo-text">Muchu Dev</span>
      </div>
      <label className="menu-button" htmlFor={menuCheckboxId}>
        <Menu />
      </label>
      <input id={menuCheckboxId} type="checkbox" hidden />

      <aside className="menu">
        <div className="logo desktop">
          <div className="logo-container">
            <img src="/logo.png" alt="logo" width={48} height={48} />
          </div>{" "}
          <span className="logo-text">Muchu Dev</span>
        </div>
        <div className="close">
          <label className="close-button" htmlFor={menuCheckboxId}>
            <Close />
          </label>
          <input id={menuCheckboxId} type="checkbox" hidden />
        </div>
        <div className="menu-links">
          <a className="links" href="#">
            home
          </a>
          <a className="links" href="#about">
            about
          </a>
          <a className="links" href="#skill">
            skill
          </a>
          <a className="links" href="#project">
            project
          </a>
          <a className="links" href="#contact">
            contact
          </a>
        </div>

        <a
          href="/AlejandroGP-CV.docx"
          download
          dow
          className="menu-button-download">
          <Download />
          <p>download cv</p>
        </a>
      </aside>
    </nav>
  );
}
