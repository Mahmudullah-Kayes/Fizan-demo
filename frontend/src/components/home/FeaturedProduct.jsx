import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { mockProducts } from '../../data/mockProducts';
import { ProductCard } from './index';

export default function FeaturedProduct() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [animatingProduct, setAnimatingProduct] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Sample products - replace with your actual products
  const products = Object.values(mockProducts).flat().slice(0, 10);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            // Reset animation when element goes out of view
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const openModal = (product) => {
    setSelectedProduct(product);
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
          description: `Experience the ultimate quality with ${product.name}. This premium grocery and food oil product is made from the finest ingredients, ensuring purity and health benefits for your cooking needs.`,
          specifications: {
            "Key Features": [
              { label: "Brand", value: product.name.split(' ')[0] },
              { label: "Type", value: "Food Oil" },
              { label: "Volume", value: "1 Liter" },
              { label: "Ingredients", value: "100% Pure Oil" }
            ],
            "Nutritional Info": [
              { label: "Calories", value: "120 kcal per serving" },
              { label: "Fat Content", value: "14g per serving" },
              { label: "Saturated Fat", value: "2g per serving" },
              { label: "Trans Fat", value: "0g per serving" }
            ],
            "Usage": [
              { label: "Best For", value: "Cooking, Frying, Salad Dressing" },
              { label: "Shelf Life", value: "24 Months" },
              { label: "Storage", value: "Cool and Dry Place" }
            ]
          },
          features: [
            "Pure and Natural",
            "Healthy Cooking",
            "No Preservatives",
            "Rich in Nutrients",
            "Versatile Usage",
            "Eco-Friendly Packaging"
          ],
          warranty: "1 Year Manufacturer Warranty"
        },
        relatedProducts: products.filter(p => p.id !== product.id)
      }
    });
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setSelectedSize('');
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    
    // Start animation
    setAnimatingProduct({
      ...selectedProduct,
      size: selectedSize,
      quantity: quantity
    });
    
    // Add to cart logic here
    console.log('Added to cart:', {
      product: selectedProduct,
      size: selectedSize,
      quantity: quantity
    });
    
    // Close modal immediately to show animation
    closeModal();
    
    // Remove animation after completion
    setTimeout(() => {
      setAnimatingProduct(null);
    }, 1000);
  };



  return (
    <section 
      ref={sectionRef}
      className={`featured-product-section py-12 bg-[#F2F4F8] transition-all duration-1200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-[1300px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Featured Products</h2>
        <p className="text-center text-gray-600 mb-8">Discover Our Best Deals!</p>

        <div className={`grid grid-cols-5 gap-6 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDetailsClick={() => openProductDetails(product)}
            />
          ))}
        </div>

        {/* About Text Section */}
        <div className="mt-12 pl-4 text-left">
          <p className="text-gray-700 font-medium mb-4">Leading Grocery Marketplace</p>
          <p className="text-gray-600 leading-relaxed mb-6">
            At Faizan Food, we are passionate about bringing the freshest, highest-quality groceries to your doorstep. Our commitment is to provide a diverse range of products that cater to every household's needs, from local spices to international ingredients. We believe in supporting local farmers and producers while ensuring that our customers have access to the best food products available.
          </p>

          <p className="text-gray-700 font-medium mb-4">Quality Products, Affordable Prices</p>
          <p className="text-gray-600 leading-relaxed mb-6">
            We understand that every meal is an opportunity to create something special. That's why we carefully curate our product range to offer premium quality at competitive prices. Whether you're a home cook looking for organic ingredients, a busy professional seeking convenient meal solutions, or a food enthusiast exploring new flavors, our selection is designed to meet your culinary needs and inspire your cooking journey.
          </p>

          <p className="text-gray-700 font-medium mb-4">Customer Satisfaction is Our Priority</p>
          <p className="text-gray-600 leading-relaxed">
            Our mission goes beyond selling groceries. We aim to be your trusted partner in nutrition and cooking. With a focus on customer satisfaction, we provide detailed product information, recipe suggestions, and responsive customer support. From farm to table, we ensure that every product meets our strict quality standards, giving you confidence in every purchase you make with us.
          </p>
        </div>
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[10000] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
              <h3 className="text-xl font-bold text-gray-900">Product Details</h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <XMarkIcon className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Product Image */}
                <div className="space-y-4">
                  <div className="aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                  
                  {/* Discount Badge */}
                  <div className="flex justify-center">
                    <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {selectedProduct.discount}% OFF - Limited Time!
                    </span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {selectedProduct.name}
                    </h4>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl font-bold text-blue-600">
                        {selectedProduct.salePrice.toLocaleString()} ৳
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        {selectedProduct.originalPrice.toLocaleString()} ৳
                      </span>
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div>
                    <h5 className="text-sm font-semibold text-gray-900 mb-3">Choose Size</h5>
                    <div className="grid grid-cols-5 gap-2">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 px-3 border rounded-lg text-sm font-medium transition-all duration-200 ${
                            selectedSize === size
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selection */}
                  <div>
                    <h5 className="text-sm font-semibold text-gray-900 mb-3">Quantity</h5>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>



                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4">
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
        </div>
      )}

      {/* Flying Product Animation */}
      {animatingProduct && (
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
        </div>
      )}


    </section>
  );
}
