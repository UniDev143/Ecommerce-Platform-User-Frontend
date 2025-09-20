import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import LocationDropdown from './LocationDropdown';
import CategoriesNav from './CategoriesNav';
import { FaShoppingBag, FaUserCircle, FaBoxOpen } from 'react-icons/fa';
import UserProfileBox from './UserProfileBox';
import UserOrdersBox from './UserOrdersBox';

const dummyOrders = [
  // Example order, leave array empty to test "no orders" state
  // { id: 1, product: "Men Alias-N Regular Shirt", date: "2024-09-18", status: "Delivered" }
];

const Header = () => {
    const [selectedCity, setSelectedCity] = useState("All");
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [showProfileBox, setShowProfileBox] = useState(false);
    const [showOrdersBox, setShowOrdersBox] = useState(false);
    const navigate = useNavigate();

    return (
        <header className="w-full">
            {/* Top Alert Bar */}
            <div className="bg-green-700 text-white text-sm text-center px-4 py-1">
                Due to the <span className="font-bold">Rain Fall</span> in Karachi, orders may be processed with a slight delay
            </div>
            {/* Main Header */}
            <div className='px-30'>
                <div className="flex items-center justify-between  py-4 bg-white">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <img src="https://cdn.worldvectorlogo.com/logos/shopify.svg" alt="Shopify" className="h-12 w-12" />
                        <span className="text-3xl font-bold text-green-700">Shopify</span>
                    </div>
                    {/* Centered Search Bar with Location */}
                    <div className="flex-1 flex justify-center">
                        <div className="flex items-center w-full max-w-2xl">
                            <LocationDropdown selectedCity={selectedCity} setSelectedCity={setSelectedCity} />
                            <div className="w-6" />
                            <SearchBar />
                        </div>
                    </div>
                    {/* User Icon & Cart */}
                    <div className="flex items-center gap-8">
                        <div
                            className="relative"
                            onMouseEnter={() => setShowUserDropdown(true)}
                            onMouseLeave={() => setShowUserDropdown(false)}
                        >
                            <FaUserCircle className="text-5xl text-green-700 cursor-pointer hover:text-green-800 transition" />
                            {showUserDropdown && (
                                <div className="absolute right-0 mt-2 w-56 bg-white border border-green-200 rounded-lg shadow-lg z-50 p-4">
                                    <div className="font-bold text-black mb-1">John Doe</div>
                                    <div className="text-gray-600 text-sm mb-2">johndoe@email.com</div>
                                    <hr className="my-2" />
                                    <button
                                        className="w-full text-left py-2 px-2 rounded hover:bg-green-50 text-green-700 font-semibold"
                                        onClick={() => setShowProfileBox(true)}
                                    >
                                        Profile
                                    </button>
                                    <button
                                        className="w-full text-left py-2 px-2 rounded hover:bg-green-50 text-green-700 font-semibold"
                                        onClick={() => setShowOrdersBox(true)}
                                    >
                                        Orders
                                    </button>
                                    <button className="w-full text-left py-2 px-2 rounded hover:bg-green-50 text-green-700 font-semibold">Logout</button>
                                </div>
                            )}
                            {/* Profile Box */}
                            {showProfileBox && (
                                <UserProfileBox onClose={() => setShowProfileBox(false)} />
                            )}
                            {/* Orders Box */}
                            {showOrdersBox && (
                                <UserOrdersBox orders={dummyOrders} onClose={() => setShowOrdersBox(false)} />
                            )}
                        </div>
                        <div className="relative">
                            <FaShoppingBag
                                className="text-4xl text-black cursor-pointer"
                                onClick={() => navigate('/cart')}
                            />
                            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full px-1.5">0</span>
                        </div>
                    </div>
                </div>
                {/* Categories */}
                <CategoriesNav />
            </div>
        </header>
    );
};

export default Header;