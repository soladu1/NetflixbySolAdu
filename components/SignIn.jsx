import React, { useState } from "react";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();
    alert(`Sign in attempted with email: ${email}`);
  };

  return (
    <div className="signin">
      <header className="signin__header">
        <a href="#">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
          />
        </a>
      </header>

      <div className="signin__content">
        <form className="signin__form" onSubmit={handleSignIn}>
          <h1>Sign In</h1>
          <div className="signin__inputGroup">
            <input
              type="email"
              placeholder="Email or phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="signin__inputGroup">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signin__button">
            Sign In
          </button>
          <div className="signin__help">
            <div className="signin__remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="signin__helpLink">Need help?</a>
          </div>
        </form>

        <div className="signin__footer">
          <p>New to Netflix? <a href="#">Sign up now</a>.</p>
          <p className="signin__captcha">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <a href="#">Learn more</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;

            
