import React, { useEffect, useState } from "react";
import "./Navbar.css";
import loogo from "../../assets/logo.png";
import searchbar from "../../assets/searchicon.png";

const Navbar = () => {
  const [selectOption, setSelectOption] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const handleChange = (event) => {
    setSelectOption(event.target.value);
  };

  // 🔥 SCROLL DETECTION
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">
        <img src={loogo} alt="logo" className="logoimage" />
      </div>

      <div className="menu_bar">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Blog</li>
          <li>Careers</li>
        </ul>
      </div>

      <div className="right_section">
        <div className="dubai">
          <select value={selectOption} onChange={handleChange}>
            <option value="">Dubai</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        </div>

        <div className="searchbar">
          <img src={searchbar} alt="search" />
        </div>

        <div className="loginbutton">
          <button>Login</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
