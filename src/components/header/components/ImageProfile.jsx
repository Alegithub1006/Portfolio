import "../styles/ProfileHeader.css";
import { SquareSvg } from "../../SquareSvg";

export const ImageProfile = () => {
  return (
    <div id="profile" className="container-profile-img">
      <img className="profile-img" src="./profile-img.webp" alt="profile-img" />
      <SquareSvg />
    </div>
  );
};
