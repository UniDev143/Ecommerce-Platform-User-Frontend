import React from 'react';
import ProductCard from './ProductCard';

const products = [
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/tecno-pop8.jpg',
    title: 'Tecno POP 8 64GB, 4GB RAM',
    price: 'Rs. 12,300',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/oppo-k12x.jpg',
    title: 'Oppo K12x 5G 128GB, 6GB RAM',
    price: 'Rs. 14,999',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/realme-narzo-n65.jpg',
    title: 'Realme Narzo N65 5G 128GB, 4GB RAM',
    price: 'Rs. 12,499',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-ce-3-lite-5g.jpg',
    title: 'OnePlus Nord CE 3 Lite 5G 128GB, 8GB RAM',
    price: 'Rs. 15,490',
  },
  {
    img: 'https://fdn2.gsmarena.com/vv/bigpic/realme-narzo-n65.jpg',
    title: 'Realme Narzo N65 5G 128GB, 4GB RAM',
    price: 'Rs. 12,499',
  },
];

const NewArrival = () => (
  <section className="my-12 px-4 md:px-16">
    <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-6">New Arrivals</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {products.map((product, idx) => (
        <ProductCard key={idx} product={product} />
      ))}
    </div>
  </section>
);

export default NewArrival;
