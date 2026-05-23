import { useState, useEffect, useRef } from 'react';
import Sidebar from './Sidebar';
import { 
  BellIcon,
  UserCircleIcon,
  ChevronDownIcon,
  Bars3Icon,
  KeyIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

export default function Header() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleChangePassword = () => {
    // TODO: Implement change password functionality
    console.log('Change password clicked');
    setIsProfileDropdownOpen(false);
  };

  const handleLogout = () => {
    // TODO: Implement logout functionality
    console.log('Logout clicked');
    setIsProfileDropdownOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 mr-4"
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 md:hidden">METTA Admin</h1>
                <div className="hidden md:block">
                  <h1 className="text-2xl font-bold text-gray-900">METTA Admin</h1>
                  <p className="text-sm text-gray-600 mt-1">Welcome back! Here's what's happening with your store today.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button 
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-50 transition-colors duration-200"
                title="Notifications"
              >
                <BellIcon className="h-6 w-6" />
              </button>

              {/* Profile dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:bg-gray-50 p-1 transition-colors duration-200"
                  title="Profile menu"
                >
                  <UserCircleIcon className="h-8 w-8 text-gray-400" />
                  <ChevronDownIcon className="ml-1 h-4 w-4 text-gray-400" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1">
                      <button 
                        onClick={handleChangePassword}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                      >
                        <KeyIcon className="h-4 w-4 mr-3 text-gray-400" />
                        Change Password
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4 mr-3 text-gray-400" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75" onClick={() => setIsMobileSidebarOpen(false)}></div>
          <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-center h-16 bg-gray-900 border-b border-gray-700">
                <span className="text-white text-xl font-semibold">METTA Admin</span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
