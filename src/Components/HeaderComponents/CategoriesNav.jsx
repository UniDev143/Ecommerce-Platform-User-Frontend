import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  "FASHION",
  "ELECTRONICS",
  "BAGS",
  "FOOTWEAR",
  "GROCERIES",
  "BEAUTY",
  "WELLNESS"
];

const CategoriesNav = () => {
  const navigate = useNavigate();

  return (
    <nav className="flex gap-4 py-2">
      {categories.map(cat => (
        <button
          key={cat}
          className="px-4 py-2 rounded hover:bg-green-100 font-semibold text-green-700 uppercase"
          onClick={() => navigate(`/category/${cat.toLowerCase()}`)}
        >
          {cat}
        </button>
      ))}
    </nav>
  );
};

export default CategoriesNav;