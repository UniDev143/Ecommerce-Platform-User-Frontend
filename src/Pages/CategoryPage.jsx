import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import Header from '../Components/HeaderComponents/Header';
import FilterSidebar from '../Components/FilterSidebar';
import ProductGrid from '../Components/ProductGrid';

const sortOptions = [
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Updated Date: Recent First", value: "date_desc" },
  { label: "Updated Date: Oldest First", value: "date_asc" },
];

const CategoryPage = () => {
  const { type } = useParams();

  // Get products of this type
  const categoryProducts = useMemo(
    () => products.filter(p => p.type.toLowerCase() === type.toLowerCase()),
    [type]
  );

  // Find min and max price in this category
  const minPrice = useMemo(
    () => categoryProducts.length ? Math.min(...categoryProducts.map(p => p.price)) : 0,
    [categoryProducts]
  );
  const maxPrice = useMemo(
    () => categoryProducts.length ? Math.max(...categoryProducts.map(p => p.price)) : 100000,
    [categoryProducts]
  );

  const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState("date_desc");
  const [showSort, setShowSort] = useState(false);

  // Reset price range when category changes
  useEffect(() => {
    setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice, type]);

  // Filtering logic
  let filtered = categoryProducts.filter(
    p =>
      p.price >= priceRange[0] &&
      p.price <= priceRange[1] &&
      (ratingFilter === 0 || p.rating === ratingFilter)
  );

  // Sorting logic
  if (sortBy === "price_desc") {
    filtered = filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "price_asc") {
    filtered = filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "date_desc") {
    filtered = filtered.sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt));
  } else if (sortBy === "date_asc") {
    filtered = filtered.sort((a, b) => new Date(a.listedAt) - new Date(b.listedAt));
  }

  // Handle price slider change
  const handlePriceChange = (e, idx) => {
    const value = Number(e.target.value);
    setPriceRange(prev =>
      idx === 0 ? [value, prev[1]] : [prev[0], value]
    );
  };

  // Handle rating filter
  const handleRatingClick = (rating) => {
    setRatingFilter(ratingFilter === rating ? 0 : rating);
  };

  return (
    <div>
      <div className="shadow-md shadow-green-200 z-20 relative">
        <Header />
      </div>
      <div className="flex p-8 pt-0">
        {/* Filter Sidebar */}
        <FilterSidebar
          minPrice={minPrice}
          maxPrice={maxPrice}
          priceRange={priceRange}
          onPriceChange={handlePriceChange}
          ratingFilter={ratingFilter}
          onRatingClick={handleRatingClick}
        />
        {/* Sort Dropdown and Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-3xl font-bold capitalize mb-4 md:mb-0">{type} Products</h2>
            <div className="relative">
              <button
                className="border border-gray-300 rounded px-4 py-2 bg-white font-semibold flex items-center gap-2"
                onMouseEnter={() => setShowSort(true)}
                onMouseLeave={() => setShowSort(false)}
              >
                Sort By: {sortOptions.find(opt => opt.value === sortBy)?.label}
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showSort && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded shadow-lg z-10"
                  onMouseEnter={() => setShowSort(true)}
                  onMouseLeave={() => setShowSort(false)}
                >
                  {sortOptions.map(opt => (
                    <div
                      key={opt.value}
                      className={`px-4 py-2 cursor-pointer hover:bg-green-50 ${sortBy === opt.value ? 'bg-green-100 font-bold' : ''}`}
                      onClick={() => { setSortBy(opt.value); setShowSort(false); }}
                    >
                      {opt.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;