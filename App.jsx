import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Row from "./components/Row";
import Footer from "./components/Footer";
import SignIn from "./components/SignIn";
import movieData from "./movieData";

function Home() {
  return (
    <div className="home">
      <Hero />
      <section className="home__rows">
        <Row title="Netflix Originals" movies={movieData.netflixOriginals} />
        <Row title="Trending Now" movies={movieData.trending} />
        <Row title="Top Rated" movies={movieData.topRated} />
        <Row title="Action Movies" movies={movieData.actionMovies} />
      </section>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="app">
      {currentPage === "signin" ? (
        <SignIn />
      ) : (
        <>
          <Header />
          <Home />
          <Footer />
        </>
      )}

      {/* Demo navigation */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "rgba(0,0,0,0.7)",
          padding: "10px",
          borderRadius: "5px",
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => setCurrentPage("home")}
          style={{ marginRight: "10px", padding: "5px 10px" }}
        >
          Home
        </button>
        <button onClick={() => setCurrentPage("signin")} style={{ padding: "5px 10px" }}>
          Sign In
        </button>
      </div>
    </div>
  );
}

export default App;
