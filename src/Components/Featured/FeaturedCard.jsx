import React from 'react';

const FeaturedCard = ({ item }) => (
  <div className="bg-blue-50 rounded-2xl flex items-center justify-center p-0 min-h-[220px] relative overflow-hidden">
    <img
      src={item.img}
      alt="featured"
      className="w-full h-full object-cover rounded-2xl"
      draggable="false"
    />
  </div>
);

export default FeaturedCard;