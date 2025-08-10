import "./Header.css";
import { FaBars, FaBell, FaPhoneAlt } from "react-icons/fa";

export default function Header() {
  return (
    <header className="header">
      <div className="left">
        <FaBars className="menu-icon" />
        <h1 className="logo">
          ABA<span className="dot">'</span> Mobile
        </h1>
      </div>
      <div className="right">
        <FaBell className="icon" />
        <FaPhoneAlt className="icon" />
      </div>
    </header>
  );
}
