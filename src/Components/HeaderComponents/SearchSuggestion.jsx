import React from 'react';

const SearchSuggestion = ({ suggestions, onSelect }) => {
  if (!suggestions.length) return null;

  return (
    <div className="absolute left-0 right-0 mt-1 bg-white border border-green-600 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
      {suggestions.map((suggestion, idx) => (
        <div
          key={idx}
          className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-green-100 border-b last:border-b-0"
          onClick={() => onSelect(suggestion.title)}
        >
          <img
            src={suggestion.img}
            alt={suggestion.title}
            className="w-14 h-14 object-cover rounded"
          />
          <div className="flex flex-col flex-1 min-w-0">
            <span className="font-medium text-black truncate">{suggestion.title}</span>
            <span className="text-sm text-green-700">{suggestion.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchSuggestion;