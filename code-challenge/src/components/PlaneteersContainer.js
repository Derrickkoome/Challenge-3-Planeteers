import React, { useState } from "react";
import Planeteer from "./Planeteer";

function PlaneteersContainer({ planeteers, searchTerm, sortByAge }) {
  const [toggledPlaneteers, setToggledPlaneteers] = useState(new Set());

  const toggleBioQuote = (id) => {
    const newToggled = new Set(toggledPlaneteers);
    if (newToggled.has(id)) {
      newToggled.delete(id);
    } else {
      newToggled.add(id);
    }
    setToggledPlaneteers(newToggled);
  };

  const filteredPlaneteers = planeteers.filter(
    (planeteer) =>
      planeteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      planeteer.bio.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedPlaneteers = [...filteredPlaneteers].sort((a, b) => {
    if (sortByAge) {
      return new Date().getFullYear() - a.born - (new Date().getFullYear() - b.born);
    }
    return a.id - b.id;
  });

  return (
    <ul className="cards">
      {sortedPlaneteers.map((planeteer) => (
        <Planeteer
          key={planeteer.id}
          planeteer={planeteer}
          isToggled={toggledPlaneteers.has(planeteer.id)}
          onToggle={() => toggleBioQuote(planeteer.id)}
        />
      ))}
    </ul>
  );
}

export default PlaneteersContainer;
