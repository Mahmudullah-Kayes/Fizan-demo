import React from 'react';
import { 
  UserGroupIcon, 
  ShoppingBagIcon, 
  TagIcon,
  ViewColumnsIcon,
  CubeIcon,
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline';

export default function DashboardStats() {
  // This would typically come from an API
  const stats = [
    {
      id: 'total-customers',
      name: 'Total Customers',
      value: '1,284',
      icon: UserGroupIcon,
      change: '+12%',
      changeType: 'increase',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      id: 'total-products',
      name: 'Total Products',
      value: '3,456',
      icon: ShoppingBagIcon,
      change: '+8%',
      changeType: 'increase',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-500',
    },
    {
      id: 'categories',
      name: 'Categories',
      value: '24',
      icon: TagIcon,
      change: '+2',
      changeType: 'increase',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
    {
      id: 'sub-categories',
      name: 'Sub Categories',
      value: '86',
      icon: ViewColumnsIcon,
      change: '+5',
      changeType: 'increase',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-500',
    },
    {
      id: 'sub-sub-categories',
      name: 'Sub-Sub Categories',
      value: '142',
      icon: CubeIcon,
      change: '+3',
      changeType: 'increase',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-500',
    },
    {
      id: 'brands',
      name: 'Brands',
      value: '38',
      icon: BuildingStorefrontIcon,
      change: '+4',
      changeType: 'increase',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      {stats.map((stat) => (
        <div 
          key={stat.id}
          className={`${stat.bgColor} rounded-lg shadow-sm p-5 border border-gray-200 transition-all duration-200 hover:shadow-md`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-full ${stat.bgColor} ${stat.iconColor}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4">
            <span className={`inline-flex items-center text-xs font-medium ${
              stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
              {stat.change}
              {stat.changeType === 'increase' ? (
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
              <span className="ml-1 text-gray-500">since last month</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
