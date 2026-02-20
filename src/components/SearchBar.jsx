import React from 'react';

const SearchBar = ({ onSearch, isLoading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const city = formData.get('city');
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="input-group">
        <label htmlFor="city-input" className="visually-hidden">
          Enter City Name
        </label>
        <input
          id="city-input"
          name="city"
          type="text"
          placeholder="Enter city name (e.g. London)"
          disabled={isLoading}
        />
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
};

export default SearchBar;