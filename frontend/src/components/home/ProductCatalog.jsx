import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockProducts, getProductsByCategory, getProductCategories } from '../../data/mockProducts';
import api from '../../config/api';
import { 
  MagnifyingGlassIcon, 
  AdjustmentsHorizontalIcon, 
  XMarkIcon 
} from '@heroicons/react/24/outline';
import { XMarkIcon as XIcon } from '@heroicons/react/24/outline';
import { ProductCard } from './index';

export default function ProductCatalog() {
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal and Cart Animation States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [animatingProduct, setAnimatingProduct] = useState(null);

  // Demo Products replaced with mock products
  const demoProducts = Object.values(mockProducts).flat();

  // Sizes for modal - now product packaging sizes
  const sizes = ['250g', '500g', '1kg', '2kg', '5kg'];

  // Categories from Navbar
  const categories = getProductCategories();

  // Filter States
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: Infinity,
    inStock: null
  });

  // Advanced Filter Modal State
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = useState(false);

  // Search and Sort States
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 15;

  // Ref for the top of the page
  const topOfPageRef = useRef(null);

  // Check URL for category on initial load
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const categoryFromUrl = searchParams.get('category') || 
      (location.hash ? location.hash.replace('#', '').replace(/-/g, ' ') : '');
    
    const normalizedCategory = categoryFromUrl 
      ? categories.find(cat => 
          cat.toLowerCase() === categoryFromUrl.toLowerCase() || 
          cat.toLowerCase() === categoryFromUrl.replace(/-/g, ' ').toLowerCase()
        ) 
      : '';

    if (normalizedCategory) {
      setFilters(prev => ({
        ...prev,
        category: normalizedCategory
      }));
    }

    // Set products and filtered products
    setProducts(demoProducts);
    setFilteredProducts(demoProducts);
    setLoading(false);

    // Scroll to top of the page
    if (topOfPageRef.current) {
      topOfPageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  // Filter and Search Effect
  useEffect(() => {
    let result = products;

    // Search Filter
    if (searchTerm) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category Filter
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }

    // Price Range Filter
    result = result.filter(product => 
      product.salePrice >= filters.minPrice && 
      product.salePrice <= filters.maxPrice
    );

    // Stock Filter
    if (filters.inStock !== null) {
      result = result.filter(product => product.inStock === filters.inStock);
    }

    // Sorting
    switch(sortBy) {
      case 'priceAsc':
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case 'nameAsc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'nameDesc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
    setCurrentPage(1);  // Reset to first page on filter change
  }, [searchTerm, filters, sortBy, products]);

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(filteredProducts.length / productsPerPage); i++) {
    pageNumbers.push(i);
  }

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
          description: `Discover the finest quality ${product.name} from Faizan Consumer. Our carefully sourced products ensure freshness, flavor, and nutritional value in every package. Perfect for home cooking, meal preparation, and everyday use.`,
          specifications: {
            "Product Details": [
              { label: "Brand", value: product.brand },
              { label: "Type", value: product.type },
              { label: "Weight", value: product.weight || "1 kg" },
              { label: "Origin", value: "Locally Sourced" }
            ],
            "Nutritional Information": [
              { label: "Calories", value: "Varies by serving" },
              { label: "Protein", value: "Check packaging" },
              { label: "Carbohydrates", value: "Check packaging" },
              { label: "Fat", value: "Check packaging" }
            ],
            "Storage & Handling": [
              { label: "Storage Condition", value: "Cool, dry place" },
              { label: "Shelf Life", value: "Check packaging" },
              { label: "Packaging", value: "Sealed for freshness" }
            ]
          },
          features: [
            "Premium Quality",
            "Fresh Ingredients",
            "Carefully Sourced",
            "Nutritious",
            "Easy to Use",
            "Authentic Flavor"
          ],
          warranty: "Quality Guarantee"
        },
        relatedProducts: products.filter(p => 
          p.category === product.category && p.id !== product.id
        )
      }
    });
  };

  // Handle category selection from dropdown
  const handleCategorySelect = (category) => {
    const categoryUrlFormat = category.toLowerCase().replace(/\s+/g, '-');
    navigate(`/products?category=${categoryUrlFormat}`);
    
    setFilters(prev => ({
      ...prev,
      category: category
    }));
  };

  // Clear all filters
  const clearAllFilters = () => {
    setFilters({
      category: '',
      minPrice: 0,
      maxPrice: Infinity,
      inStock: null
    });
    setSearchTerm('');
    setSortBy('default');
    navigate('/products');
  };

  // Modal and Cart Animation Functions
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

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
    </div>
  );

  if (error) return (
    <div className="text-center text-red-500 text-xl mt-20 bg-gray-50 min-h-screen">
      {error}
    </div>
  );

  return (
    <div 
      ref={topOfPageRef}
      className="bg-gradient-to-br from-blue-50 to-white min-h-screen py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Header with Dynamic Title and Breadcrumbs */}
        <div className="mb-10">
          <nav className="flex mb-4" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-2">
              <li className="inline-flex items-center">
                <button 
                  onClick={() => navigate('/')}
                  className="text-sm text-gray-700 hover:text-blue-600 transition"
                >
                  Home
                </button>
              </li>
              {filters.category && (
                <>
                  <li>
                    <div className="flex items-center">
                      <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-500 ml-2">{filters.category}</span>
                    </div>
                  </li>
                </>
              )}
            </ol>
          </nav>
          
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              {filters.category ? `${filters.category} Products` : 'Our Products'}
            </h1>
            {(filters.category || searchTerm || sortBy !== 'default') && (
              <button 
                onClick={clearAllFilters}
                className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition"
              >
                <XMarkIcon className="h-5 w-5 mr-1" />
                Clear All Filters
              </button>
            )}
          </div>
          <p className="mt-3 max-w-2xl text-xl text-gray-500">
            {filters.category 
              ? `Explore our range of high-quality ${filters.category} products` 
              : 'Discover our comprehensive product lineup'}
          </p>
        </div>

        {/* Filters and Search Section */}
        <div className="mb-10 bg-white shadow-md rounded-lg p-6">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            {/* Search Input */}
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            {/* Category Dropdown */}
            <div className="relative">
              <select
                value={filters.category}
                onChange={(e) => handleCategorySelect(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="default">Sort By</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="nameAsc">Name: A to Z</option>
                <option value="nameDesc">Name: Z to A</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-md">
            <p className="text-2xl text-gray-500 mb-4">No products found matching your criteria</p>
            <button 
              onClick={clearAllFilters}
              className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className={`grid grid-cols-5 gap-6 transition-all duration-1000 ease-out ${
              filteredProducts.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDetailsClick={() => openProductDetails(product)}
                />
              ))}
            </div>

            {/* Pagination */}
            {pageNumbers.length > 1 && (
              <div className="mt-10 flex justify-center space-x-2">
                {pageNumbers.map(number => (
                  <button
                    key={number}
                    onClick={() => setCurrentPage(number)}
                    className={`px-4 py-2 rounded-md transition-colors ${
                      currentPage === number 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 shadow-sm'
                    }`}
                  >
                    {number}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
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
                <XIcon className="h-5 w-5 text-gray-500" />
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
    </div>
  );
}
