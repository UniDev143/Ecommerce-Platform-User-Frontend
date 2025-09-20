import React, { useState, useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const banners = [
  {
    img: 'https://i.imgur.com/8Km9tLL.jpg',
    title: 'New season, new trends',
    subtitle: 'Elevate your wardrobe with style',
    desc: '800+ BRANDS TO CHOOSE THEM.',
  },
  {
    img: 'https://i.imgur.com/2nCt3Sbl.jpg',
    title: 'Big Sale!',
    subtitle: 'Up to 50% off on selected items',
    desc: 'Limited time only.',
  },
  {
    img: 'https://i.imgur.com/0y8Ftya.jpg',
    title: 'Fresh Arrivals',
    subtitle: 'Discover the latest products',
    desc: 'Shop the new collection.',
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState('in');
  const timeoutRef = useRef(null);
  const fadeTimeoutRef = useRef(null);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setFade('out');
      fadeTimeoutRef.current = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % banners.length);
        setFade('in');
      }, 500);
    }, 2500);
    return () => {
      clearTimeout(timeoutRef.current);
      clearTimeout(fadeTimeoutRef.current);
    };
  }, [current]);

  const goTo = (idx) => {
    setFade('out');
    setTimeout(() => {
      setCurrent(idx);
      setFade('in');
    }, 300);
    clearTimeout(timeoutRef.current);
    clearTimeout(fadeTimeoutRef.current);
  };

  const prev = () => goTo((current - 1 + banners.length) % banners.length);
  const next = () => goTo((current + 1) % banners.length);

  return (
    <div className="w-full flex justify-center items-center mt-6">
      <div className="relative w-full h-[380px] md:h-[480px] rounded-xl overflow-hidden">
        <img
          src={banners[current].img}
          alt={banners[current].title}
          className={`w-full h-full object-cover transition-opacity duration-500 ${fade === 'out' ? 'opacity-40' : 'opacity-100'}`}
        />
        {/* Overlay text */}
        <div className={`absolute inset-0 flex flex-col justify-center px-10 bg-black/40 transition-opacity duration-500 ${fade === 'out' ? 'opacity-40' : 'opacity-100'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{banners[current].title}</h2>
          <p className="text-lg md:text-2xl text-white mb-1">{banners[current].subtitle}</p>
          <p className="text-white font-semibold">{banners[current].desc}</p>
        </div>
        {/* Left/Right Arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-green-600 hover:text-white text-black rounded-full p-2 shadow transition"
        >
          <FaChevronLeft size={28} />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-green-600 hover:text-white text-black rounded-full p-2 shadow transition"
        >
          <FaChevronRight size={28} />
        </button>
        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`w-3 h-3 rounded-full border-2 ${current === idx ? 'bg-green-600 border-green-600' : 'bg-white border-white'} transition`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;