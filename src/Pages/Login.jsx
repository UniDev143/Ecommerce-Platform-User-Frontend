import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

const Login = () => {
    const [isSignup, setIsSignup] = useState(true);
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: "url('src/assets/LoginBG.jpg')" }}
        >
            <div className="bg-white bg-opacity-90 rounded-2xl shadow-2xl flex w-full max-w-6xl h-[90vh] overflow-hidden">
                {/* Left Side */}
                <div className="hidden md:block w-1/2 h-full relative">
                    <img
                        src="src/assets/Loginside.png"
                        alt="Side visual"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>

                {/* Right Side (Form) */}
                <div className="flex flex-col justify-center w-full md:w-1/2 p-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">{isSignup ? 'Create your account' : 'Sign in to your account'}</h2>
                    <form className="flex flex-col gap-4">
                        {isSignup && (
                            <input type="text" placeholder="Name" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400" required />
                        )}
                        <input type="email" placeholder="Email" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400" required />
                        <input type="password" placeholder="Password" className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400" required />
                        {isSignup && (
                            <div className="flex items-center text-xs">
                                <input type="checkbox" id="terms" className="mr-2" required />
                                <label htmlFor="terms">I agree to all Terms & Conditions</label>
                            </div>
                        )}
                        <button type="submit" className="bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition">{isSignup ? 'Sign up' : 'Sign in'}</button>
                    </form>
                    <div className="flex items-center my-4">
                        <div className="flex-grow h-px bg-gray-300" />
                        <span className="mx-2 text-gray-400 text-xs">or continue with</span>
                        <div className="flex-grow h-px bg-gray-300" />
                    </div>
                    <div className="flex gap-4 mb-4">
                        <button className="flex-1 border py-2 rounded hover:bg-gray-100 transition flex items-center justify-center gap-2">
                            <FcGoogle size={22} /> Google
                        </button>
                        <button className="flex-1 border py-2 rounded hover:bg-gray-100 transition flex items-center justify-center gap-2">
                            <FaFacebook size={22} className="text-blue-600" /> Facebook
                        </button>
                    </div>
                    <div className="text-center text-sm text-gray-600">
                        {isSignup ? (
                            <span>Already have an account? <button type="button" className="text-green-600 hover:underline" onClick={() => setIsSignup(false)}>Sign in</button></span>
                        ) : (
                            <span>Don't have an account? <button type="button" className="text-green-600 hover:underline" onClick={() => setIsSignup(true)}>Sign up</button></span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
