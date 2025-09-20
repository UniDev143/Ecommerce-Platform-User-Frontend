import React from 'react';
import FeaturedCard from './FeaturedCard';

const featured = [
  {
    img: 'https://api.spicezgold.com/download/file_1734525879105_banner-7.jpg',
  },
  {
    img: 'https://api.spicezgold.com/download/file_1734525879105_banner-7.jpg',
  },
  {
    img: 'https://api.spicezgold.com/download/file_1734525879105_banner-7.jpg',
  },
  {
    img: 'https://api.spicezgold.com/download/file_1734525879105_banner-7.jpg',
  },
];

const Featured = () => (
  <section className="my-12 px-4 md:px-16">
    <h2 className="text-2xl md:text-3xl font-bold text-black mb-1">FEATURED PRODUCTS</h2>
    <p className="text-gray-500 mb-6">Do not miss the current offers until the end of March.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {featured.map((item, idx) => (
        <FeaturedCard key={idx} item={item} />
      ))}
    </div>
  </section>
);

export default Featured;