import "./GridMenu.css";
import { FaWallet, FaCreditCard, FaDollarSign, FaFileAlt, FaExchangeAlt, FaQrcode, FaMapMarkerAlt, FaStopwatch } from "react-icons/fa";
//import { MdAccountBalance } from "react-icons/md";
import { GiCash } from "react-icons/gi";

const menuItems = [
  { label: "Accounts", icon: <FaWallet /> },
  { label: "Cards", icon: <FaCreditCard /> },
  { label: "Payments", icon: <FaDollarSign /> },
  { label: "New Account", icon: <FaFileAlt /> },
  { label: "Cash to ATM", icon: <GiCash /> },
  { label: "Transfers", icon: <FaExchangeAlt /> },
  { label: "Scan QR", icon: <FaQrcode /> },
  { label: "Loans", icon: <FaStopwatch /> },
  { label: "Locator", icon: <FaMapMarkerAlt /> },
];

export default function GridMenu() {
  return (
    <div className="grid-menu">
      {menuItems.map((item, i) => (
        <div key={i} className="grid-item">
          <div className="icon">{item.icon}</div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
