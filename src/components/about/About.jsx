import { AboutInfo } from "./components/AboutInfo";
import { Subtitle } from "../Subtitle";
export default function About() {
  return (
    <section id="about" className="container-about">
      <Subtitle>ABOUT</Subtitle>
      <AboutInfo />
    </section>
  );
}
