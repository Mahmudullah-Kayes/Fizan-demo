import { 
  UsersIcon,
  ShoppingBagIcon,
  CurrencyDollarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

export default function StatsCards() {
  const stats = [
    {
      name: 'Total Users',
      stat: '71,897',
      icon: UsersIcon,
      change: '12%',
      changeType: 'increase',
    },
    {
      name: 'Total Orders',
      stat: '58,432',
      icon: ShoppingBagIcon,
      change: '5.4%',
      changeType: 'increase',
    },
    {
      name: 'Total Revenue',
      stat: '৳24,57,890',
      icon: CurrencyDollarIcon,
      change: '3.2%',
      changeType: 'decrease',
    },
    {
      name: 'Active Products',
      stat: '2,847',
      icon: ChartBarIcon,
      change: '8.1%',
      changeType: 'increase',
    },
  ];

  return (
    <div>
      <h3 className="text-lg leading-6 font-medium text-gray-900">Overview</h3>
      <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
          >
            <dt>
              <div className="absolute bg-indigo-500 rounded-md p-3">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
            </dt>
            <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{item.stat}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {item.changeType === 'increase' ? '+' : '-'}
                {item.change}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
