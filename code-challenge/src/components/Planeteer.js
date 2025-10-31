import React from "react";

function Planeteer({ planeteer, isToggled, onToggle }) {
  const age = new Date().getFullYear() - planeteer.born;

  return (
    <li className="cards__item">
      <div className="card">
        <img
          src={planeteer.pictureUrl}
          alt={planeteer.name}
          className="card__image"
          onClick={onToggle}
          style={{ cursor: "pointer" }}
        />
        <div className="card__content">
          <div className="card__title">
            {planeteer.name} ({age} years old)
          </div>
          <p className="card__text">
            {isToggled ? planeteer.quote : planeteer.bio}
          </p>
          <div className="card__detail">
            <p>{planeteer.twitter}</p>
            <p>{planeteer.fromUSA ? "USA-based" : "Working overseas"}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default Planeteer;
