import React from "react";

function SearchBar({ searchTerm, setSearchTerm, sortByAge, setSortByAge }) {
  return (
    <div className="search">
      <input
        type="text"
        className="searchTerm"
        placeholder="Search by name or bio..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <label style={{ marginLeft: "10px" }}>
        Sort by age (youngest first):
        <input
          type="checkbox"
          checked={sortByAge}
          onChange={(e) => setSortByAge(e.target.checked)}
          style={{ marginLeft: "5px" }}
        />
      </label>
    </div>
  );
}

export default SearchBar;
