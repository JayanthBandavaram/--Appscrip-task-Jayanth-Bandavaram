import "./Header.css";
import {
  FaBars,
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";
import { MdLanguage } from "react-icons/md";

export default function Header() {
  return (
    <header className="header">
      <div className="top-row">
  
        <FaBars className="hamburger mobile-only" />

  
        <div className="logo-text">LOGO</div>


        <div className="icons">
          <FaSearch />
          <FaHeart />
          <FaShoppingCart />

 
          <FaUser className="desktop-only" />
          <MdLanguage className="desktop-only" />
        </div>
      </div>

      <nav className="nav-links">
        <a>SHOP</a>
        <a>SKILLS</a>
        <a>STORIES</a>
        <a>ABOUT</a>
        <a>CONTACT US</a>
      </nav>
    </header>
  );
}
