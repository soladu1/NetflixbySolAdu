import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__top">Questions? Call 000-800-040-1843</p>
        <div className="footer__links">
          <div className="footer__linkColumn">
            <a href="#">FAQ</a>
            <a href="#">Investor Relations</a>
            <a href="#">Privacy</a>
            <a href="#">Speed Test</a>
          </div>
          <div className="footer__linkColumn">
            <a href="#">Help Centre</a>
            <a href="#">Jobs</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Legal Notices</a>
          </div>
          <div className="footer__linkColumn">
            <a href="#">Account</a>
            <a href="#">Ways to Watch</a>
            <a href="#">Corporate Information</a>
            <a href="#">Only on Netflix</a>
          </div>
          <div className="footer__linkColumn">
            <a href="#">Media Centre</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
        <p className="footer__country">Netflix India</p>
        <p className="copyright">&copy; Solomon Adugna, September 2025</p>
      </div>
    </footer>
  );
}

export default Footer;
