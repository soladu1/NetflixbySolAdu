import React, { useState } from "react";

function Thumbnail({ movie }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="thumbnail"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={movie.image} alt={movie.title} className="thumbnail__image" />

      {isHovered && (
        <div className="thumbnail__hover">
          <div className="thumbnail__hoverButtons">
            <button className="thumbnail__button"><i className="fas fa-play"></i></button>
            <button className="thumbnail__button"><i className="fas fa-plus"></i></button>
            <button className="thumbnail__button"><i className="fas fa-thumbs-up"></i></button>
            <button className="thumbnail__button"><i className="fas fa-thumbs-down"></i></button>
          </div>
          <div className="thumbnail__hoverInfo">
            <div className="thumbnail__match">98% Match</div>
            <div className="thumbnail__age">13+</div>
            <div className="thumbnail__duration">2h 15m</div>
            <div className="thumbnail__hd">HD</div>
          </div>
          <div className="thumbnail__genres">
            <span>Action</span> • <span>Adventure</span> • <span>Fantasy</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Thumbnail;
