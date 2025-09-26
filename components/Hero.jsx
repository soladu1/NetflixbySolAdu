import React from "react";

function Hero() {
  return (
    <div className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Unlimited movies, TV shows, and more.</h1>
        <h2 className="hero__subtitle">Watch anywhere. Cancel anytime.</h2>

        <div className="hero__cta">
          <h3 className="hero__ctaText">
            Ready to watch? Enter your email to create or restart your membership.
          </h3>
          <div className="hero__form">
            <input type="email" placeholder="Email address" className="hero__input" />
            <button className="hero__button">
              Get Started <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="hero__overlay"></div>
      <img
        className="hero__bg"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/ab180a27-b661-44d7-a6d9-940cb32f2f4a/7fb62e44-31fd-4e1f-b6ad-0b5c8c2a20ef/IN-en-20231009-popsignuptwoweeks-perspective_alpha_website_large.jpg"
        alt="Netflix Background"
      />
    </div>
  );
}

export default Hero;
