import React, { useState } from "react";

import { BiFoodMenu, BiSearch } from "react-icons/bi";

function Navbar() {
  return (
    <nav className="nav">
      <div className="title">
        <BiFoodMenu />
        FoodyDots
      </div>
      <div className="sub-nav">
        <a href="#home" className="link">
          Home
        </a>
        <a href="#menu-section" className="link">
          Menu
        </a>
        <a href="#service" className="link">
          Service
        </a>
        <a href="#delivery" className="link">
          Delivery
        </a>
        <a href="#contact" className="link">
          Contact
        </a>
      </div>

      <div className="search-and-btn">
        <div className="search-container">
          <input type="text" className="search-input" />
          <BiSearch className="search-icon" />
        </div>

        <button className="btn btn-order-now">Order Now</button>
      </div>
    </nav>
  );
}

export default Navbar;
