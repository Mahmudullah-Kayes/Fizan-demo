import { useState } from 'react';
import { 
  ShoppingCartIcon,
  XMarkIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

export default function Cart() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Organic Mustard Oil (1L)",
      price: 250,
      quantity: 1,
      image: "/products/oil.jpg"
    },
    {
      id: 2,
      name: "Basmati Rice Premium (1kg)",
      price: 150,
      quantity: 2,
      image: "/products/sugar.jpg"
    },
    {
      id: 3,
      name: "Premium Tea Leaves (100g)",
      price: 100,
      quantity: 1,
      image: "/products/tea.jpg"
    },
    {
      id: 4,
      name: "Pure Honey (500g)",
      price: 200,
      quantity: 1,
      image: "/products/holud.jpg"
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const formatPrice = (price) => {
    return `${price.toLocaleString()}৳`;
  };

  return (
    <>
      {/* Cart Toggle Button - Always visible */}
      <div className={`fixed top-1/2 transform -translate-y-1/2 -translate-y-12 z-[9999] transition-all duration-300 ${
        isOpen ? 'right-full sm:right-96 max-w-sm sm:max-w-none' : 'right-0'
      }`}>
        <div className="flex flex-col items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 sm:p-3 rounded-l-lg shadow-lg transition-all duration-300 hover:scale-105 group mb-1"
          >
            <ShoppingCartIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          {getTotalItems() > 0 && (
            <div className="bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center text-[10px] sm:text-xs">
              {getTotalItems()}
            </div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full sm:w-96 max-w-sm sm:max-w-none bg-white shadow-2xl transform transition-transform duration-300 z-[9998] ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Cart Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <ShoppingCartIcon className="h-6 w-6 mr-2 text-blue-600" />
              Shopping Cart
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors"
            >
              <XMarkIcon className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ShoppingCartIcon className="h-16 w-16 mb-4 text-gray-300" />
                <p className="text-lg font-medium">Your cart is empty</p>
                <p className="text-sm">Add some products to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-start space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md bg-gray-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </h3>
                        <p className="text-lg font-bold text-blue-600 mt-1">
                          {formatPrice(item.price)}
                        </p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-2 bg-white rounded-lg border border-gray-300">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-gray-100 rounded-l-lg transition-colors"
                            >
                              <MinusIcon className="h-4 w-4 text-gray-600" />
                            </button>
                            <span className="px-3 py-1 text-sm font-medium text-gray-900 min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-gray-100 rounded-r-lg transition-colors"
                            >
                              <PlusIcon className="h-4 w-4 text-gray-600" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                        
                        {/* Item Total */}
                        <div className="mt-2 text-right">
                          <p className="text-sm text-gray-600">
                            Total: <span className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 bg-gray-50 p-6">
              <div className="space-y-4">
                {/* Total Summary */}
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-gray-900">Total ({getTotalItems()} items):</span>
                  <span className="text-blue-600">{formatPrice(getTotalPrice())}</span>
                </div>
                
                {/* Action Buttons */}
                <div className="space-y-2">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200">
                    Proceed to Checkout
                  </button>
                  <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                    View Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[9997]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
