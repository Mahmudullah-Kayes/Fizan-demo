import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  HomeIcon,
  ShoppingBagIcon,
  DocumentTextIcon,
  NewspaperIcon,
  CogIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  EnvelopeIcon,
  CurrencyDollarIcon,
  PaintBrushIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  EllipsisHorizontalCircleIcon
} from '@heroicons/react/24/outline';

export default function Sidebar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({
    'Products MGT': true,
    'Footer MGT': true,
    'NewsLetter MGT': true,
    'Currency MGT': true,
    'Site Customization': true,
    'Others': true,
    'Settings': true
  });

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/admin/dashboard', 
      icon: HomeIcon, 
      current: location.pathname === '/admin/dashboard' 
    },
    { 
      name: 'Order MGT', 
      href: '/admin/orders', 
      icon: ClipboardDocumentListIcon, 
      current: location.pathname === '/admin/orders' 
    },
    { 
      name: 'Report', 
      href: '#', 
      icon: ChartBarIcon, 
      current: false 
    },
    { 
      name: 'Products MGT', 
      icon: ShoppingBagIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Top Category', href: '#' },
        { name: 'Category', href: '#' },
        { name: 'Sub-Category', href: '#' },
        { name: 'Sub-Sub-Category', href: '#' },
        { name: 'Products', href: '#' },
        { name: 'Product Report', href: '#' },
      ]
    },

    { 
      name: 'Footer MGT', 
      icon: NewspaperIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Support', href: '#' },
        { name: 'About Us', href: '#' },
        { name: 'Social Info', href: '#'}
      ]
    },
    { 
      name: 'NewsLetter MGT', 
      icon: EnvelopeIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'News Letter', href: '#' },
        { name: 'Newsletter Report', href: '#' }
      ]
    },
    { 
      name: 'Currency MGT', 
      icon: CurrencyDollarIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Currency', href: '#' },
        { name: 'Site Currency', href: '#' }
      ]
    },
    { 
      name: 'Site Customization', 
      icon: PaintBrushIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Home Slider', href: '#' },
        { name: 'Website Info', href: '#' },
        { name: 'Badges ', href: '#' },
        { name: 'Backend MGT', href: '#' }
      ]
    },
    { 
      name: 'Others', 
      icon: EllipsisHorizontalCircleIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Delivery Method', href: '#' },
        { name: 'Payment Method', href: '#' }
      ]
    },
    { 
      name: 'Settings', 
      icon: CogIcon, 
      current: false,
      hasDropdown: true,
      children: [
        { name: 'Users MGT', href: '#' },
        { name: 'Customers MGT', href: '#' },
        { name: 'Keywords MGT', href: '#' }
      ]
    }
  ];

  const toggleDropdown = (itemName) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        >
          {isMobileMenuOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:block`}>
        <nav className="space-y-1 pb-16">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.hasDropdown ? (
                <div>
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className={`${
                      item.current
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-gray-200 hover:bg-gray-700 hover:text-white'
                    } group w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200`}
                  >
                    <div className="flex items-center">
                      <item.icon
                        className={`${
                          item.current ? 'text-blue-200' : 'text-gray-300 group-hover:text-white'
                        } mr-3 flex-shrink-0 h-5 w-5`}
                      />
                      {item.name}
                    </div>
                    {openDropdowns[item.name] ? (
                      <ChevronDownIcon className="h-4 w-4 text-gray-300" />
                    ) : (
                      <ChevronRightIcon className="h-4 w-4 text-gray-300" />
                    )}
                  </button>
                  
                  {openDropdowns[item.name] && (
                    <div className="ml-8 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <a
                          key={child.name}
                          href={child.href}
                          className="group flex items-center px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg font-medium transition-all duration-200 border-l-2 border-gray-600 hover:border-blue-400"
                        >
                          <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-blue-400"></span>
                          {child.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  className={`${
                    item.current
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-200 hover:bg-gray-700 hover:text-white'
                  } group flex items-center px-3 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200`}
                >
                  <item.icon
                    className={`${
                      item.current ? 'text-blue-200' : 'text-gray-300 group-hover:text-white'
                    } mr-3 flex-shrink-0 h-5 w-5`}
                  />
                  {item.name}
                </a>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
