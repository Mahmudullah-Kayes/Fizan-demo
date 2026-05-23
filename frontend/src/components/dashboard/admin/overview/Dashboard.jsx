import { useState } from 'react';
import AdminLayout from '../common/AdminLayout';
import { DashboardStats, OutOfStockProducts, LatestProducts } from '.';

export default function Dashboard() {
  return (
    <AdminLayout>
      {/* Stats Overview */}
      <DashboardStats />
      
      {/* Products Tables */}
      <div className="grid grid-cols-1 gap-8">
        {/* Out of Stock Products */}
        <OutOfStockProducts />
        
        {/* Latest Products */}
        <LatestProducts />
      </div>
    </AdminLayout>
  );
}
