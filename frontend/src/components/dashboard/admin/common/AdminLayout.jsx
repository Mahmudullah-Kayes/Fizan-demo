import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden md:flex md:w-64 bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl">
          <div className="flex flex-col h-screen w-full">
            <div className="flex items-center justify-center h-16 bg-gray-900 border-b border-gray-700">
              <span className="text-white text-xl font-semibold">METTA Admin</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
              <Sidebar />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <Header />
          
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
