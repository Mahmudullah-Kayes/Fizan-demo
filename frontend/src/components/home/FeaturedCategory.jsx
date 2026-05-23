import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductCategories } from '../../data/mockProducts';

export default function FeaturedCategory() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  // Sample categories - replace with your actual categories
  const bannerImages = [
    '/banner/chili.jpg', 
    '/banner/ghi.jpg', 
    '/banner/holud.jpg', 
    '/banner/oil 3.jpg', 
    '/banner/sugar.jpg', 
    '/banner/sugar1.jpg', 
    '/banner/tea 1.jpg'
  ];

  const categories = getProductCategories().map((category, index) => ({
    id: index + 1,
    name: category,
    image: bannerImages[index % bannerImages.length]
  }));

  // Split categories into two rows
  const firstRow = categories.slice(0, 8);
  const secondRow = categories.slice(8, 16);

  // Handle category click
  const handleCategoryClick = (categoryName) => {
    // Convert category name to URL-friendly format
    const categoryUrlFormat = categoryName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/products?category=${categoryUrlFormat}`);
  };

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

  return (
    <section 
      ref={sectionRef}
      className={`featured-category-section py-12 bg-[#F2F4F8] transition-all duration-1200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-[1300px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Featured Categories</h2>
        <p className="text-center text-gray-600 mb-8">Check & Get Your Desired Product!</p>
        
        {/* Categories Grid */}
        <div className={`transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* First Row */}
          <div className="grid grid-cols-8 gap-3 mb-6">
            {firstRow.map((category) => (
              <div
                key={category.id}
                className="category-card group cursor-pointer"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-center text-gray-800 group-hover:text-cyan-600 transition-colors">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-8 gap-3">
            {secondRow.map((category) => (
              <div
                key={category.id}
                className="category-card group cursor-pointer"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-center text-gray-800 group-hover:text-cyan-600 transition-colors">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
