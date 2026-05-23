import { useState, useEffect, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { 
  StarIcon, 
  HeartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  CheckIcon,
  TruckIcon,
  ShieldCheckIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import JsBarcode from 'jsbarcode';

export default function ProductDetails({ product, onClose, relatedProducts = [], showBackButton = false, onBack }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specifications');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [barcodeUrl, setBarcodeUrl] = useState(null);
  const barcodeRef = useRef(null);
  const [animatingProduct, setAnimatingProduct] = useState(null);

  // Sample product data if none provided
  const defaultProduct = {
    id: 1,
    name: "Organic Mustard Oil Premium Quality",
    code: "FAIZAN-OIL-001",
    barcode: "1234567890123",
    images: [
      "/products/oil.jpg",
      "/products/oil.jpg",
      "/products/oil.jpg",
      "/products/oil.jpg"
    ],
    price: 250,
    originalPrice: 300,
    discount: 17,
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    stockCount: 50,
    description: "Experience the rich, authentic flavor of our premium organic mustard oil. Cold-pressed and carefully sourced, this oil is perfect for cooking, seasoning, and adding depth to your favorite dishes. Rich in nutrients and free from additives, it's the ideal choice for health-conscious home cooks.",
    specifications: {
      "Product Details": [
        { label: "Brand", value: "Faizan Consumer" },
        { label: "Type", value: "Mustard Oil" },
        { label: "Origin", value: "Locally Sourced" },
        { label: "Processing", value: "Cold Pressed" }
      ],
      "Nutritional Information": [
        { label: "Serving Size", value: "1 Tablespoon (15ml)" },
        { label: "Calories", value: "135 kcal" },
        { label: "Total Fat", value: "15g" },
        { label: "Saturated Fat", value: "2.5g" }
      ],
      "Storage & Handling": [
        { label: "Storage Condition", value: "Cool, dry place" },
        { label: "Shelf Life", value: "12 months from packaging date" },
        { label: "Packaging", value: "Glass Bottle" }
      ]
    },
    features: [
      "100% Organic",
      "Cold Pressed",
      "No Preservatives",
      "Rich in Nutrients",
      "Authentic Flavor",
      "Locally Sourced"
    ],
    warranty: "Quality Guarantee"
  };

  // Get product data from router state or use prop
  const productData = location.state?.productData || product || defaultProduct;
  const relatedProductsData = location.state?.relatedProducts || relatedProducts;

  // Sizes for modal - packaging sizes
  const sizes = ['250ml', '500ml', '1L', '2L'];

  const reviews = [
    {
      id: 1,
      user: "Amina Rahman",
      rating: 5,
      date: "2024-01-15",
      comment: "Absolutely love the quality of this mustard oil! The flavor is authentic and it's perfect for traditional Bengali cooking."
    },
    {
      id: 2,
      user: "Rashid Khan",
      rating: 4,
      date: "2024-01-10",
      comment: "Great oil with a rich taste. The cold-pressed method really makes a difference in the flavor."
    },
    {
      id: 3,
      user: "Fatima Begum",
      rating: 5,
      date: "2024-01-05",
      comment: "Best mustard oil I've used. Healthy, pure, and adds amazing flavor to my dishes."
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        i < Math.floor(rating) ? (
          <StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />
        ) : (
          <StarIcon key={i} className="h-4 w-4 text-gray-300" />
        )
      );
    }
    return stars;
  };

  const handleAddToCart = () => {
    // Start animation
    setAnimatingProduct({
      ...productData,
      image: productData.images[selectedImage],
      size: selectedSize,
      quantity: quantity
    });
    
    // Add to cart logic here
    console.log('Added to cart:', {
      product: productData,
      size: selectedSize,
      quantity: quantity
    });
    
    // Remove animation after completion
    setTimeout(() => {
      setAnimatingProduct(null);
    }, 1000);
  };

  // Generate barcode using useEffect
  useEffect(() => {
    if (barcodeRef.current && productData.barcode) {
      try {
        JsBarcode(barcodeRef.current, productData.barcode, {
          format: "CODE128",
          width: 2,
          height: 40,
          displayValue: false,
          background: "#ffffff",
          lineColor: "#000000"
        });
      } catch (error) {
        console.error('Barcode generation failed:', error);
      }
    }
  }, [productData.barcode]);

  const tabs = [
    { id: 'specifications', name: 'Specifications' },
    { id: 'description', name: 'Description' },
    { id: 'reviews', name: `Reviews (${reviews.length})` }
  ];

  return (
    <div className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Home</span>
              <ChevronRightIcon className="h-4 w-4" />
              <span>Laptops</span>
              <ChevronRightIcon className="h-4 w-4" />
              <span className="text-gray-900 font-medium">Gaming Laptops</span>
            </div>
          </nav>

        <div className="bg-white overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative bg-white rounded-lg overflow-hidden group">
                <div className="aspect-square">
                  <img
                    src={productData.images[selectedImage]}
                    alt={productData.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-600" />
                </button>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {productData.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-full object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Title and Rating */}
              <div>
                <div className="mb-2">
                  <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                    {productData.name}
                  </h1>
                </div>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-1">
                    {renderStars(productData.rating)}
                    <span className="text-sm text-gray-600 ml-2">
                      {productData.rating} ({productData.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                
                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-blue-600">
                      {productData.price.toLocaleString()} ৳
                    </span>
                    {productData.originalPrice && (
                      <>
                        <span className="text-xl text-gray-500 line-through">
                          {productData.originalPrice.toLocaleString()} ৳
                        </span>
                        <span className="bg-red-100 text-red-600 px-2 py-1 text-sm font-semibold rounded">
                          {productData.discount}% OFF
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-white p-4 border border-gray-100 rounded-lg space-y-3">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Product Code: <span className="font-mono text-gray-900">{productData.code}</span></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">Barcode:</span>
                    <div className="bg-white px-3 py-2 border border-gray-200 rounded inline-block">
                      <canvas 
                        ref={barcodeRef}
                        className="block h-10"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-3">
                <div className="flex items-center">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-1.5" />
                  <span className="text-green-700 text-sm font-medium">In stock</span>
                </div>
              </div>
              
              {/* Quantity */}
              <div className="mb-4">
                <div className="mb-1 text-sm font-medium text-gray-700">Quantity</div>
                <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white h-10 w-[140px]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <div className="flex-1 text-center font-medium">{quantity}</div>
                  <button
                    onClick={() => setQuantity(Math.min(productData.stockCount, quantity + 1))}
                    disabled={quantity >= productData.stockCount}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="bg-white p-4 border border-gray-100 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <CpuChipIcon className="h-5 w-5 mr-2 text-blue-600" />
                  Key Features
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {productData.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <CheckIcon className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleAddToCart}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-medium transition-colors">
                  Buy Now
                </button>
              </div>


            </div>
          </div>

          {/* Tabs Section */}
          <div>
            {/* Tab Navigation */}
            <div className="border-t border-gray-200">
              <nav className="flex space-x-8 px-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {activeTab === 'description' && (
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {productData.description}
                  </p>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="space-y-8">
                  {Object.entries(productData.specifications).map(([sectionTitle, specs]) => (
                    <div key={sectionTitle} className="space-y-4">
                      <h3 className="text-lg font-semibold text-blue-600 border-b border-blue-200 pb-2">
                        {sectionTitle}
                      </h3>
                      <div className="bg-gray-50 rounded-lg overflow-hidden">
                        <div className="space-y-0">
                          {specs.map((spec, index) => (
                            <div key={index} className={`flex py-3 px-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                              <div className="w-1/3 text-gray-600 font-medium">
                                {spec.label}
                              </div>
                              <div className="flex-1 text-gray-900">
                                {spec.value.includes('\n') ? (
                                  <div className="space-y-1">
                                    {spec.value.split('\n').map((line, lineIndex) => (
                                      <div key={lineIndex}>{line}</div>
                                    ))}
                                  </div>
                                ) : (
                                  spec.value
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Customer Reviews</h3>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
                      Write a Review
                    </button>
                  </div>
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="bg-gray-50 p-6 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-900">{review.user}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex">{renderStars(review.rating)}</div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProductsData.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-5 gap-6">
              {relatedProductsData.slice(0, 5).map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`, { 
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
                        description: `Discover the authentic flavor of ${product.name}. Carefully sourced and processed to maintain the highest quality, this product is perfect for adding depth and nutrition to your home-cooked meals.`,
                        specifications: {
                          "Product Details": [
                            { label: "Brand", value: product.brand },
                            { label: "Type", value: product.type },
                            { label: "Weight", value: product.weight || "1 kg" },
                            { label: "Origin", value: "Locally Sourced" }
                          ],
                          "Nutritional Information": [
                            { label: "Serving Size", value: "Check packaging" },
                            { label: "Calories", value: "Varies" },
                            { label: "Protein", value: "Check packaging" },
                            { label: "Carbohydrates", value: "Check packaging" }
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
                      relatedProducts: relatedProductsData.filter(p => 
                        p.category === product.category && p.id !== product.id
                      )
                    }
                  })}
                >
                  <div className="aspect-square bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-blue-600">
                        {product.salePrice?.toLocaleString()} ৳
                      </span>
                      <span className="bg-cyan-500 text-white px-3 py-1 text-xs font-semibold rounded">
                        View
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      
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
