import React, { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <a href="https://www.netflix.com/browse">
        <img
          className="header__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
      </a>

      <div className="header__nav">
        <div className="header__navMain">
          <a href="https://www.netflix.com/browse" className="header__navItem">Home</a>
          <a href="https://www.netflix.com/browse/genre/83" className="header__navItem">TV Shows</a>
          <a href="https://www.netflix.com/browse/genre/34399" className="header__navItem">Movies</a>
          <a href="https://www.netflix.com/latest" className="header__navItem">New & Popular</a>
          <a href="https://www.netflix.com/browse/my-list" className="header__navItem">My List</a>
        </div>

        <div className="header__navSecondary">
          <button className="header__searchBtn">
            <i className="fas fa-search"></i>
          </button>

          <div
            className="header__hamburger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="header__hamburgerLine"></div>
            <div className="header__hamburgerLine"></div>
            <div className="header__hamburgerLine"></div>
          </div>

          <div className="header__profile">
            <div
              className="header__avatar"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                alt="Profile"
              />
              <i className={`fas fa-caret-down ${isMenuOpen ? "header__caretOpen" : ""}`}></i>
            </div>

            {isMenuOpen && (
              <div className="header__dropdown">
                <a href="https://www.netflix.com/youraccount">Account</a>
                <a href="https://help.netflix.com/">Help Center</a>
                <a href="#">Sign out of Netflix</a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`header__mobileNav ${isMobileMenuOpen ? "header__mobileNavOpen" : ""}`}>
        <button className="header__mobileClose" onClick={() => setIsMobileMenuOpen(false)}>
          <i className="fas fa-times"></i>
        </button>

        <a href="https://www.netflix.com/browse" className="header__mobileNavItem">Home</a>
        <a href="https://www.netflix.com/browse/genre/83" className="header__mobileNavItem">TV Shows</a>
        <a href="https://www.netflix.com/browse/genre/34399" className="header__mobileNavItem">Movies</a>
        <a href="https://www.netflix.com/latest" className="header__mobileNavItem">New & Popular</a>
        <a href="https://www.netflix.com/browse/my-list" className="header__mobileNavItem">My List</a>
      </div>
    </header>
  );
}

export default Header;