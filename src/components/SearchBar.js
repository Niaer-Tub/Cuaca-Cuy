import React from "react";

const SearchBar = ({ city, setCity }) => {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Telusuri kota"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  );
};

export default SearchBar;