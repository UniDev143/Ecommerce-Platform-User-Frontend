import React, { useState, useRef, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import SearchSuggestion from './SearchSuggestion';

// Example product data for suggestions
const suggestionsList = [
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/tecno-pop8.jpg',
    title: 'Tecno POP 8 64 GB, 4 GB RAM, Black, Mobile Phone...',
    price: 'Rs. 12300',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/oppo-k12x.jpg',
    title: 'Oppo K12x 5G 128 GB, 6 GB RAM, Breeze Blue, Mobile...',
    price: 'Rs. 14999',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/realme-narzo-n65.jpg',
    title: 'Realme Narzo N65 5G 128 GB, 4 GB RAM, Amber Gold, ...',
    price: 'Rs. 12499',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-ce-3-lite-5g.jpg',
    title: 'OnePlus Nord CE 3 Lite 5G 128 GB, 8 GB RAM, Pastel...',
    price: 'Rs. 15490',
  },
  // ...add more as needed
];

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef(null);

  // Filter suggestions based on input
  const filteredSuggestions = suggestionsList.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) && query.length > 0
  );

  // Close suggestions on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (title) => {
    setQuery(title);
    setShowSuggestions(false);
  };

  const handleSearch = () => {
    if (query.trim()) {
      alert(`Searching for: ${query}`);
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative w-full max-w-2xl" ref={ref}>
      <div className="flex items-center bg-white border border-green-600 rounded-lg px-6 py-4 h-14">
        <input
          type="text"
          placeholder="Search for products..."
          className="bg-transparent flex-1 outline-none text-black text-lg"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => query && setShowSuggestions(true)}
          onKeyDown={e => {
            if (e.key === 'Enter') handleSearch();
          }}
        />
        <button
          type="button"
          onClick={handleSearch}
          className="ml-2 p-2 rounded-full bg-green-600 hover:bg-green-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <FaSearch className="text-white text-2xl" />
        </button>
      </div>
      {showSuggestions && filteredSuggestions.length > 0 && (
        <SearchSuggestion
          suggestions={filteredSuggestions}
          onSelect={handleSelect}
        />
      )}
    </div>
  );
};

export default SearchBar;