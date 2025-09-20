import React, { useState, useRef, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const cities = [
  "All", "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Gujranwala"
];

const LocationDropdown = ({ selectedCity, setSelectedCity }) => {
  const [showCities, setShowCities] = useState(false);
  const locationRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowCities(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={locationRef}>
      <button
        className="border border-green-600 rounded-lg px-4 py-2 text-black text-sm bg-white min-w-[160px] flex items-center gap-1"
        onClick={() => setShowCities((prev) => !prev)}
        type="button"
      >
        Your Location <span className="font-bold text-green-700 ml-1">{selectedCity}</span>
        <FaChevronDown className="ml-2 text-xs" />
      </button>
      {showCities && (
        <div className="absolute left-0 mt-2 w-full bg-white border border-green-600 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
          {cities.map((city) => (
            <div
              key={city}
              className={`px-4 py-2 cursor-pointer hover:bg-green-100 ${selectedCity === city ? "bg-green-50 font-bold text-green-700" : ""}`}
              onClick={() => {
                setSelectedCity(city);
                setShowCities(false);
              }}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationDropdown;