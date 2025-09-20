import React, { useState } from 'react';
import { FaHome, FaShoppingCart, FaCreditCard, FaTimes } from 'react-icons/fa';
import Header from '../Components/HeaderComponents/Header';
import Subscription from '../Components/Subscription';
import CartCard from '../Components/AddToCart/CartCard';
import products from '../data/products';

const AddToCart = () => {
  const [productsState, setProductsState] = useState(products);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Personal Info, 2: Payment
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contact: '',
    paymentMethod: 'cod'
  });
  
  // Get products where addToCart is true
  const cartItems = productsState.filter(product => product.addToCart === true);

  // Function to remove item from cart
  const removeFromCart = (productId) => {
    setProductsState(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, addToCart: false }
          : product
      )
    );
  };

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle continue to payment
  const handleContinueToPayment = () => {
    if (formData.name && formData.address && formData.contact) {
      setCheckoutStep(2);
    } else {
      alert('Please fill all required fields');
    }
  };

  // Handle place order
  const handlePlaceOrder = () => {
    // Clear all products from cart by setting addToCart to false
    setProductsState(prevProducts =>
      prevProducts.map(product => ({
        ...product,
        addToCart: false
      }))
    );
    
    alert('Order placed successfully!');
    setShowCheckout(false);
    setCheckoutStep(1);
    setFormData({ name: '', address: '', contact: '', paymentMethod: 'cod' });
  };

  return (
    <div>
      <div className="shadow-md shadow-green-200 z-20 relative">
        <Header />
      </div>
      <div className="min-h-[60vh] flex flex-col md:flex-row px-8 py-10 bg-white">
        {/* Cart Summary */}
        <div className="ps-20 px-10 ">
          <h2 className="text-2xl font-bold mb-2 text-black">YOUR CART</h2>
          <p className="text-gray-700">
            There are <span className="text-red-500 font-bold">{cartItems.length}</span> products in your cart
          </p>
        </div>
        {/* Cart Content */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center">
              <div className="mb-4">
                <span className="relative inline-block">
                  <FaShoppingCart className="text-blue-400" size={120} />
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full px-2 py-1">
                    0
                  </span>
                </span>
              </div>
              <h3 className="text-2xl font-semibold mb-2 text-black">Your Cart is currently empty</h3>
              <button
                className="mt-6 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full transition"
                onClick={() => window.location.href = '/'}
              >
                <FaHome />
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="w-full relative">
              {/* Render cart items here */}
              {cartItems.map((item, idx) => (
                <CartCard 
                  key={idx} 
                  item={item} 
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
              
              {/* Checkout Section - Bottom Right */}
              <div className="flex justify-end mt-6">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 min-w-80">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">Rs {totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Shipping:</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <hr className="border-gray-200" />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-red-500">Rs {totalPrice.toLocaleString()}</span>
                    </div>
                    <button 
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 mt-4"
                      onClick={() => setShowCheckout(true)}
                    >
                      <FaCreditCard />
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg border-2 border-gray-300 shadow-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                {checkoutStep === 1 ? 'Shipping Information' : 'Payment Method'}
              </h2>
              <button 
                onClick={() => setShowCheckout(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {checkoutStep === 1 ? (
              // Step 1: Personal Information
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    placeholder="Enter your complete address"
                    rows="3"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
                <button
                  onClick={handleContinueToPayment}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition"
                >
                  Continue to Payment
                </button>
              </div>
            ) : (
              // Step 2: Payment Method
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center p-3 border rounded-lg opacity-50">
                    <input
                      type="radio"
                      id="easypaisa"
                      name="paymentMethod"
                      value="easypaisa"
                      disabled
                      className="mr-3"
                    />
                    <label htmlFor="easypaisa" className="text-gray-400 flex-1">
                      <div className="font-medium">EasyPaisa</div>
                      <div className="text-sm">Coming Soon</div>
                    </label>
                  </div>
                  
                  <div className="flex items-center p-3 border rounded-lg opacity-50">
                    <input
                      type="radio"
                      id="jazzcash"
                      name="paymentMethod"
                      value="jazzcash"
                      disabled
                      className="mr-3"
                    />
                    <label htmlFor="jazzcash" className="text-gray-400 flex-1">
                      <div className="font-medium">JazzCash</div>
                      <div className="text-sm">Coming Soon</div>
                    </label>
                  </div>
                  
                  <div className="flex items-center p-3 border rounded-lg opacity-50">
                    <input
                      type="radio"
                      id="mastercard"
                      name="paymentMethod"
                      value="mastercard"
                      disabled
                      className="mr-3"
                    />
                    <label htmlFor="mastercard" className="text-gray-400 flex-1">
                      <div className="font-medium">Master Card</div>
                      <div className="text-sm">Coming Soon</div>
                    </label>
                  </div>
                  
                  <div className="flex items-center p-3 border-2 border-green-500 rounded-lg bg-green-50">
                    <input
                      type="radio"
                      id="cod"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="mr-3 accent-green-500"
                    />
                    <label htmlFor="cod" className="text-gray-900 flex-1">
                      <div className="font-semibold">Cash on Delivery</div>
                      <div className="text-sm text-green-600">Available Now</div>
                    </label>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setCheckoutStep(1)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Subscription />
    </div>
  );
};

export default AddToCart;