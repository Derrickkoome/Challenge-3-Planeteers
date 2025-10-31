import React, { useState, useEffect } from "react";

import Header from "./Header";
import RandomButton from "./RandomButton";
import PlaneteersContainer from "./PlaneteersContainer";
import SearchBar from "./SearchBar";

function App() {
  const [planeteers, setPlaneteers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByAge, setSortByAge] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8003/planeteers")
      .then((response) => response.json())
      .then((data) => setPlaneteers(data));
  }, []);

  const addPlaneteer = (newPlaneteer) => {
    fetch("http://localhost:8003/planeteers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPlaneteer),
    })
      .then((response) => response.json())
      .then((addedPlaneteer) => {
        setPlaneteers([...planeteers, addedPlaneteer]);
      });
  };

  return (
    <div>
      <Header />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortByAge={sortByAge}
        setSortByAge={setSortByAge}
      />
      <RandomButton addPlaneteer={addPlaneteer} />
      <PlaneteersContainer
        planeteers={planeteers}
        searchTerm={searchTerm}
        sortByAge={sortByAge}
      />
    </div>
  );
}

export default App;
