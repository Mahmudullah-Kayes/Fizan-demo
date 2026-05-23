import React, { useState } from 'react';

export default function LatestProducts() {
  // This would typically come from an API
  const [products, setProducts] = useState([
    {
      id: 'PRD-098',
      name: 'Premium Noise Cancelling Earbuds',
      image: 'https://via.placeholder.com/80',
      sellPrice: '$129.99',
      addedDate: '2023-08-15',
    },
    {
      id: 'PRD-099',
      name: 'Ultra Slim Laptop Stand',
      image: 'https://via.placeholder.com/80',
      sellPrice: '$49.99',
      addedDate: '2023-08-14',
    },
    {
      id: 'PRD-100',
      name: 'Wireless Charging Pad',
      image: 'https://via.placeholder.com/80',
      sellPrice: '$34.99',
      addedDate: '2023-08-14',
    },
    {
      id: 'PRD-101',
      name: 'Smart Home Security Camera',
      image: 'https://via.placeholder.com/80',
      sellPrice: '$89.99',
      addedDate: '2023-08-13',
    },
    {
      id: 'PRD-102',
      name: 'Portable Bluetooth Speaker',
      image: 'https://via.placeholder.com/80',
      sellPrice: '$79.99',
      addedDate: '2023-08-12',
    },
  ]);

  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Latest Added Products</h3>
        <p className="mt-1 text-sm text-gray-500">
          Most recently added products to your inventory.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sell Price
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Added Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {product.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 rounded-md object-cover" src={product.image} alt={product.name} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.sellPrice}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.addedDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 text-xs font-medium"
                    >
                      View
                    </button>
                    <button
                      className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200 text-xs font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Showing 5 products
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            View All
          </button>
        </div>
      </div>
    </div>
  );
}
