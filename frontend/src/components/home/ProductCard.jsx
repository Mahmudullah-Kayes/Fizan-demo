import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function ProductCard({ product, onDetailsClick }) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [animatingProduct, setAnimatingProduct] = useState(null);

  // Sizes for modal
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const openModal = (product) => {
    setSelectedProduct(product);
    setSelectedSize('');
    setQuantity(1);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setSelectedSize('');
    setQuantity(1);
  };

  const openProductDetails = (product) => {
    // Navigate to product details page with product ID
    navigate(`/product/${product.id}`, { 
      state: { 
        productData: {
          ...product,
          code: `PROD-${product.id.toString().padStart(4, '0')}`,
          barcode: `${Math.random().toString().slice(2, 15)}`,
          images: [product.image, product.image, product.image, product.image],
          price: product.salePrice,
          rating: 4.5,
          reviewCount: Math.floor(Math.random() * 200) + 50,
          inStock: true,
          stockCount: Math.floor(Math.random() * 20) + 5,
          description: `Discover the pure essence of quality with ${product.name}. Our carefully sourced and processed food oil brings natural goodness to your kitchen, ensuring delicious and healthy meals for you and your family.`,
          specifications: {
            "Product Details": [
              { label: "Brand", value: product.name.split(' ')[0] },
              { label: "Product Name", value: product.name },
              { label: "Origin", value: "Locally Sourced" },
              { label: "Packaging", value: "Food-Grade Bottle" }
            ],
            "Nutritional Information": [
              { label: "Net Weight", value: "1 Liter" },
              { label: "Shelf Life", value: "12 Months" },
              { label: "Storage", value: "Cool, Dry Place" },
              { label: "Dietary Info", value: "Vegetarian, Gluten-Free" }
            ]
          },
          features: [
            "Pure & Natural",
            "Cold-Pressed",
            "No Preservatives",
            "Rich in Nutrients",
            "Healthy Cooking Option",
            "Premium Quality"
          ],
          warranty: "Quality Guaranteed"
        },
        relatedProducts: []  // You might want to pass related products if available
      }
    });
  };

  const handleAddToCart = () => {
    // Removed size selection check
    
    // Start animation
    setAnimatingProduct({
      ...selectedProduct,
      quantity: quantity
    });
    
    // Add to cart logic here
    console.log('Added to cart:', {
      product: selectedProduct,
      quantity: quantity
    });
    
    // Close modal immediately to show animation
    closeModal();
    
    // Remove animation after completion
    setTimeout(() => {
      setAnimatingProduct(null);
    }, 1000);
  };

  // Modal Renderer using Portal
  const ModalRenderer = () => {
    if (!selectedProduct) return null;

    return ReactDOM.createPortal(
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-[10000] flex items-center justify-center p-4 overflow-y-auto"
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100vw', 
          height: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          overscrollBehavior: 'contain'
        }}
      >
        <div 
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl relative"
          style={{
            maxWidth: '800px',
            width: '90%',
            margin: '0 auto'
          }}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
            <h3 className="text-xl font-bold text-gray-900">Product Details</h3>
            <button
              onClick={closeModal}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors absolute top-4 right-4"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 flex items-center justify-center">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-contain p-8"
                  />
                </div>
                
                {/* Removed discount badge under the image */}
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">
                    {selectedProduct.name}
                  </h4>
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl font-bold text-blue-600">
                      {selectedProduct.salePrice.toLocaleString()} ৳
                    </span>
                    <span className="text-xl text-gray-500 line-through">
                      {selectedProduct.originalPrice.toLocaleString()} ৳
                    </span>
                    {selectedProduct.discount > 0 && (
                      <span className="text-sm text-green-600 font-semibold">
                        ({selectedProduct.discount}% OFF)
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Description */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 line-clamp-[2.5] relative">
                    {selectedProduct.description}
                    <span className="text-gray-600 ml-0">...</span>
                    <span 
                      onClick={() => {
                        closeModal();
                        openProductDetails(selectedProduct);
                      }}
                      className="text-blue-600 hover:underline cursor-pointer ml-0.5 bg-white"
                    >
                      Read more
                    </span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4 mt-auto">
                  <button
                    onClick={closeModal}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <>
      {/* Product Card */}
      <div
        className="product-card group cursor-pointer"
        onClick={() => onDetailsClick ? onDetailsClick(product) : openProductDetails(product)}
      >
        <div className="bg-white text-center rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col items-center">
          {/* Product Image */}
          <div className="relative border-b border-gray-200 w-full">
            <div className="aspect-square bg-white flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-3/4 h-3/4 object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            {/* Discount Badge */}
            {product.discount > 0 && (
              <div className="absolute bottom-0 left-0 bg-cyan-500 text-white px-1.5 py-0.5 text-xs font-semibold rounded-r-full">
                {product.discount}% Discount
              </div>
            )}
          </div>

          {/* Product Content */}
          <div className="p-4 flex flex-col items-center w-full flex-grow">
            {/* Product Name - Centered, Fixed Height */}
            <h3 className="text-sm font-medium text-gray-800 mb-3 leading-5 h-10 text-center line-clamp-2">
              {product.name}
            </h3>

            {/* Price Section - Centered */}
            <div className="mt-auto flex items-center justify-center space-x-3 mb-3">
              <span className="text-lg font-bold text-red-600">
                {product.salePrice.toLocaleString()} ৳
              </span>
              <span className="text-sm text-gray-500 line-through">
                {product.originalPrice.toLocaleString()} ৳
              </span>
            </div>

            {/* Buy Now Button - Centered */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                openModal(product);
              }}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 text-sm font-semibold transition-colors rounded"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Modal Renderer */}
      <ModalRenderer />

      {/* Flying Product Animation */}
      {animatingProduct && (
        ReactDOM.createPortal(
          <div className="fixed inset-0 pointer-events-none z-[10001]">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-fly-to-cart">
              <div className="w-16 h-16 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden transform scale-100 animate-pulse">
                <img
                  src={animatingProduct.image}
                  alt={animatingProduct.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>
          </div>,
          document.body
        )
      )}
    </>
  );
}
