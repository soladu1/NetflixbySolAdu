import React, { useState, useRef } from "react";
import Thumbnail from "./Thumbnail";

function Row({ title, movies }) {
  const [isMoved, setIsMoved] = useState(false);
  const rowRef = useRef(null);

  const handleClick = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__posters">
        <i
          className={`fas fa-chevron-left row__arrow row__arrowLeft ${
            !isMoved && "row__arrowHidden"
          }`}
          onClick={() => handleClick("left")}
        ></i>

        <div className="row__postersWrapper" ref={rowRef}>
          {movies.map((movie) => (
            <Thumbnail key={movie.id} movie={movie} />
          ))}
        </div>

        <i
          className="fas fa-chevron-right row__arrow row__arrowRight"
          onClick={() => handleClick("right")}
        ></i>
      </div>
    </div>
  );
}

export default Row;
