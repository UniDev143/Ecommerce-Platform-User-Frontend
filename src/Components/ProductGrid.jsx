import React from 'react';
import ProductCard from './NewArrival/ProductCard';

const ProductGrid = ({ products, type }) => {
  return (
    <main className="flex-1">
      <h2 className="text-3xl font-bold capitalize mb-6">{type} </h2>
      {products.length === 0 ? (
        <div>No products found in this category.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default ProductGrid;