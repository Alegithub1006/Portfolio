import { NavBar } from "./components/NavBar";
import { ProfileHeader } from "./components/ProfileHeader";

export default function Header() {
  return (
    <div className="container-header">
      <NavBar />
      <ProfileHeader />
    </div>
  );
}
