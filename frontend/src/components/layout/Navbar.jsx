import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  UserIcon, 
  GlobeAltIcon,
  Bars3Icon,
  XMarkIcon,
  HomeIcon, 
  InformationCircleIcon, 
  EnvelopeIcon, 
  HeartIcon, 
  TagIcon, 
  LanguageIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredSubcategory, setHoveredSubcategory] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const [openMobileCategories, setOpenMobileCategories] = useState([]);

  const categories = [
    { 
      name: 'Oil', 
      subcategories: [
        { 
          name: 'Cooking Oils', 
          subcategories: ['Mustard Oil', 'Sunflower Oil', 'Olive Oil'] 
        }
      ]
    },
    { 
      name: 'Rice', 
      subcategories: [
        { 
          name: 'Rice Types', 
          subcategories: ['Basmati', 'Brown Rice', 'Long Grain'] 
        }
      ]
    },
    { 
      name: 'Spices', 
      subcategories: [
        { 
          name: 'Spice Varieties', 
          subcategories: ['Turmeric', 'Chili Powder', 'Garam Masala'] 
        }
      ]
    },
    { 
      name: 'Tea', 
      subcategories: [
        { 
          name: 'Tea Types', 
          subcategories: ['Black Tea', 'Green Tea', 'Masala Chai'] 
        }
      ]
    },
    { 
      name: 'Sugar', 
      subcategories: [
        { 
          name: 'Sugar Varieties', 
          subcategories: ['White Sugar', 'Brown Sugar', 'Organic Sugar'] 
        }
      ]
    },
    { 
      name: 'Pulses', 
      subcategories: [
        { 
          name: 'Pulse Types', 
          subcategories: ['Red Lentils', 'Chickpeas', 'Dal Varieties'] 
        }
      ]
    },
    { 
      name: 'Flour', 
      subcategories: [
        { 
          name: 'Flour Types', 
          subcategories: ['Whole Wheat', 'All-Purpose', 'Maida'] 
        }
      ]
    },
    { 
      name: 'Condiments', 
      subcategories: [
        { 
          name: 'Sauce Types', 
          subcategories: ['Tomato Ketchup', 'Chili Sauce', 'Sauces'] 
        }
      ]
    },
    { 
      name: 'Snacks', 
      subcategories: [
        { 
          name: 'Snack Varieties', 
          subcategories: ['Potato Chips', 'Roasted Peanuts', 'Namkeen'] 
        }
      ]
    },
    { 
      name: 'Pickles', 
      subcategories: [
        { 
          name: 'Pickle Types', 
          subcategories: ['Mango Pickle', 'Mixed Vegetable Pickle', 'Homemade Style'] 
        }
      ]
    },
    { 
      name: 'Dry Fruits', 
      subcategories: [
        { 
          name: 'Dry Fruit Varieties', 
          subcategories: ['Cashews', 'Mixed Nuts', 'Almonds'] 
        }
      ]
    },
    { 
      name: 'Baking Essentials', 
      subcategories: [
        { 
          name: 'Baking Products', 
          subcategories: ['Vanilla Extract', 'Baking Powder', 'Essentials'] 
        }
      ]
    },
    { 
      name: 'Breakfast Cereals', 
      subcategories: [
        { 
          name: 'Cereal Types', 
          subcategories: ['Muesli', 'Corn Flakes', 'Oats'] 
        }
      ]
    },
    { 
      name: 'Pasta and Noodles', 
      subcategories: [
        { 
          name: 'Pasta Varieties', 
          subcategories: ['Whole Wheat Pasta', 'Instant Noodles', 'Pasta Types'] 
        }
      ]
    },
    { 
      name: 'Spreads and Jams', 
      subcategories: [
        { 
          name: 'Spread Types', 
          subcategories: ['Strawberry Jam', 'Peanut Butter', 'Spreads'] 
        }
      ]
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search functionality
    console.log('Searching for:', searchQuery);
  };

  const handleMouseEnter = (index, hasSubcategories) => {
    // Clear any existing timeout
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    
    // Reset subcategory when entering new category
    setHoveredSubcategory(null);
    
    // Set the hovered category immediately
    setHoveredCategory(hasSubcategories ? index : null);
  };

  const handleMouseLeave = () => {
    // Set timeout to hide dropdowns
    const timeout = setTimeout(() => {
      setHoveredCategory(null);
      setHoveredSubcategory(null);
    }, 150);
    setHoverTimeout(timeout);
  };

  const toggleMobileCategory = (index) => {
    setOpenMobileCategories(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleSubcategoryMouseEnter = (subIndex, hasSubSubcategories) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setHoveredSubcategory(hasSubSubcategories ? subIndex : null);
  };

  const handleSubcategoryMouseLeave = () => {
    const timeout = setTimeout(() => {
      setHoveredSubcategory(null);
    }, 150);
    setHoverTimeout(timeout);
  };

  // New function to handle category navigation
  const handleCategoryNavigation = (categoryName) => {
    // Convert category name to URL-friendly format
    const categoryUrlFormat = categoryName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/products?category=${categoryUrlFormat}`);
    
    // Close mobile menu if open
    setIsMenuOpen(false);
  };

  // New function to handle static page navigation
  const handleStaticPageNavigation = () => {
    // Do nothing for now
    return;
  };

  return (
    <>
      {/* Top Bar - Non-sticky */}
      <div className="text-white relative z-[60]">
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/background.jpg)',
            backgroundRepeat: 'repeat',
            backgroundSize: 'auto'
          }}
        ></div>
        
        <div className="bg-transparent px-4 py-3 relative z-10">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-base">
            {/* Desktop Layout */}
            <div className="hidden md:flex items-center space-x-6">
              <div 
                onClick={() => navigate('/')} 
                className="text-white font-bold text-2xl cursor-pointer"
              >
                <svg width="120" height="32" viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <text x="0" y="24" fill="currentColor" fontSize="20" fontWeight="bold" fontFamily="Arial, sans-serif">Faizan</text>
                </svg>
              </div>
              
              {/* Search Bar */}
              <div className="w-96">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white text-black px-4 py-2 pr-10 rounded focus:outline-none focus:ring-2 focus:ring-orange-700"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    <MagnifyingGlassIcon className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden flex items-center justify-between w-full">
              {/* Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-orange-100"
              >
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>

              {/* Brand and Search */}
              <div className="flex items-center space-x-4">
                <div 
                  onClick={() => navigate('/')} 
                  className="text-white font-bold text-xl cursor-pointer"
                >
                  <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="18" fill="currentColor" fontSize="16" fontWeight="bold" fontFamily="Arial, sans-serif">METTA</text>
                  </svg>
                </div>
                
                {/* Mobile Search Bar */}
                <div className="w-48">
                  <form onSubmit={handleSearch} className="relative">
                    <input
                      type="text"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white text-black px-3 py-1 pr-8 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-700"
                    />
                    <button
                      type="submit"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
                    >
                      <MagnifyingGlassIcon className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Desktop Right Side Icons */}
            <div className="hidden md:flex items-center justify-center space-x-6">
              <div className="flex flex-col items-center cursor-pointer group" onClick={() => navigate('/')}>
                <HomeIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">Home</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group" onClick={() => handleStaticPageNavigation()}>
                <InformationCircleIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">About us</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group" onClick={() => handleStaticPageNavigation()}>
                <EnvelopeIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">Contact us</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group">
                <UserIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">Support</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group">
                <TagIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">Latest Offers</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group">
                <LanguageIcon className="h-6 w-6 mb-1 text-white transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium text-white">Language</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Sticky */}
      <nav className="bg-white text-black sticky top-0 z-50 shadow-md">
        <div className="w-full">


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-stretch justify-center px-4">
            <div className="flex items-stretch space-x-0 text-sm font-bold whitespace-nowrap">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="relative group flex items-stretch"
                >
                  <div
                    onClick={() => handleCategoryNavigation(category.name)}
                    className="flex items-center px-3 py-3 hover:bg-cyan-500 hover:text-white transition-all duration-200 h-full cursor-pointer"
                  >
                    {category.name}
                  </div>
                  
                  {/* Dropdown Menu */}
                  {category.subcategories.length > 0 && (
                    <div className="absolute top-full left-0 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-2">
                        {category.subcategories.map((subcategory, subIndex) => (
                          <div 
                            key={subIndex}
                            className="relative group/sub"
                          >
                            <div
                              onClick={() => handleCategoryNavigation(subcategory.name)}
                              className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-cyan-500 hover:text-white transition-colors duration-200 cursor-pointer"
                            >
                              {subcategory.name}
                              {subcategory.subcategories?.length > 0 && (
                                <span className="text-xs">→</span>
                              )}
                            </div>
                            
                            {/* Third Level Dropdown */}
                            {subcategory.subcategories?.length > 0 && (
                              <div className="absolute top-0 left-full w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200">
                                <div className="py-2">
                                  {subcategory.subcategories.map((subSubcategory, subSubIndex) => (
                                    <div
                                      key={subSubIndex}
                                      onClick={() => handleCategoryNavigation(subSubcategory)}
                                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-cyan-500 hover:text-white transition-colors duration-200 cursor-pointer"
                                    >
                                      {subSubcategory}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200">
              <div className="flex flex-col">
                {categories.map((category, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between border-b border-gray-100">
                      {category.subcategories.length > 0 ? (
                        <button
                          onClick={() => toggleMobileCategory(index)}
                          className="flex-1 flex items-center justify-between py-3 px-4 hover:bg-cyan-500 hover:text-white transition-all duration-200"
                        >
                          <span>{category.name}</span>
                          <svg 
                            className={`w-4 h-4 transform transition-transform ${openMobileCategories.includes(index) ? 'rotate-90' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      ) : (
                        <div
                          onClick={() => 
                            category.name === 'Home' 
                              ? navigate('/') 
                              : category.name === 'About us' || category.name === 'Contact us'
                                ? handleStaticPageNavigation()
                                : handleCategoryNavigation(category.name)
                          }
                          className="flex-1 py-3 px-4 hover:bg-cyan-500 hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          {category.name}
                        </div>
                      )}
                    </div>
                    {category.subcategories.length > 0 && openMobileCategories.includes(index) && (
                      <div className="bg-gray-50">
                        {category.subcategories.map((subcategory, subIndex) => (
                          <div
                            key={subIndex}
                            onClick={() => handleCategoryNavigation(subcategory.name)}
                            className="block py-2 px-8 text-sm text-gray-600 hover:bg-cyan-500 hover:text-white transition-colors duration-200 border-b border-gray-100 cursor-pointer"
                          >
                            {subcategory.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Mobile Top Navigation Items */}
                <div className="border-t border-gray-300 bg-gray-100">
                  <div className="py-2 px-4">
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">Quick Access</h3>
                    <div className="space-y-2">
                      <Link to="#customer-care" className="block py-2 px-2 text-sm text-gray-700 hover:bg-cyan-500 hover:text-white rounded" onClick={() => setIsMenuOpen(false)}>
                        Support
                      </Link>
                      <Link to="#latest-offers" className="block py-2 px-2 text-sm text-gray-700 hover:bg-cyan-500 hover:text-white rounded" onClick={() => setIsMenuOpen(false)}>
                        Latest Offers
                      </Link>

                      <Link to="#language" className="block py-2 px-2 text-sm text-gray-700 hover:bg-cyan-500 hover:text-white rounded" onClick={() => setIsMenuOpen(false)}>
                        Language
                      </Link>
                      <div className="border-t border-gray-300 my-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
