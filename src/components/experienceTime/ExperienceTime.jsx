import { Subtitle } from "../Subtitle";
import { DateTimeExp } from "./components/DateTimeExp";
import "./styles/ExperienceTime.css";

export default function ExperienceTime() {
  return (
    <div className="container-clock">
      <Subtitle>Experience Real Time</Subtitle>
      <DateTimeExp />
    </div>
  );
}
