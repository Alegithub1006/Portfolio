import { ImageProfile } from "./ImageProfile";
import { ProfileInfo } from "./ProfileInfo";
import "../styles/ProfileHeader.css";
import { SpanCategory } from "../../SpanCategory";

export const ProfileHeader = () => {
  return (
    <div id="home" className="profile-container">
      <ImageProfile />
      <ProfileInfo />
      {/* <SpanCategory label={"Junior"} /> */}
    </div>
  );
};
