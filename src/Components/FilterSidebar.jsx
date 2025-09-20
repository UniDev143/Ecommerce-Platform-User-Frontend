import React from 'react';

const FilterSidebar = ({ 
  minPrice, 
  maxPrice, 
  priceRange, 
  onPriceChange, 
  ratingFilter, 
  onRatingClick 
}) => {
  return (
    <aside className="w-full max-w-xs mr-8">
      <div className="mb-8">
        <div className="font-bold mb-2">FILTER BY PRICE</div>
        <div className="flex items-center gap-2 mb-2">
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={priceRange[0]}
            onChange={e => onPriceChange(e, 0)}
            className="w-full accent-purple-600"
            disabled={minPrice === maxPrice}
          />
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={priceRange[1]}
            onChange={e => onPriceChange(e, 1)}
            className="w-full accent-purple-600"
            disabled={minPrice === maxPrice}
          />
        </div>
        <div className="flex justify-between text-sm">
          <span>From: <b>Rs: {priceRange[0]}</b></span>
          <span>To: <b>Rs: {priceRange[1]}</b></span>
        </div>
      </div>
      <div>
        <div className="font-bold mb-2">FILTER BY RATING</div>
        {[5, 4, 3, 2, 1].map(rating => (
          <div
            key={rating}
            className="flex items-center cursor-pointer mb-1"
            onClick={() => onRatingClick(rating)}
          >
            <span className="text-yellow-500 text-lg mr-2">
              {'★'.repeat(rating)}
              {'☆'.repeat(5 - rating)}
            </span>
            {ratingFilter === rating && (
              <span className="ml-2 text-green-600 font-bold">✓</span>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default FilterSidebar;