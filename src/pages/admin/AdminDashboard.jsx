import React from 'react';
import SalesChart from '../../components/admin/SalesChart'; // <-- IMPOR KOMPONEN CHART

// Data dummy untuk contoh
const stats = [
  { name: 'Total Revenue', value: 'Rp 150,2M', change: '+12.5%' },
  { name: 'New Orders', value: '12', change: '+5.2%' },
  { name: 'Total Products', value: '85', change: '' },
  { name: 'New Users', value: '6', change: '+2.1%' },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'John Doe', total: 'Rp 550.000', status: 'Processing' },
  { id: 'ORD-002', customer: 'Jane Smith', total: 'Rp 1.200.000', status: 'Shipped' },
  { id: 'ORD-003', customer: 'Budi', total: 'Rp 350.000', status: 'Pending' },
];

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500">{stat.name}</h3>
            <p className="text-3xl font-bold my-2">{stat.value}</p>
            {stat.change && <p className="text-green-500 text-sm">{stat.change} from last month</p>}
          </div>
        ))}
      </div>

      {/* Area Grafik dan Aktivitas Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grafik Penjualan */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Sales Trend (Last 7 Days)</h3>
          {/* GANTI PLACEHOLDER DENGAN KOMPONEN CHART */}
          <SalesChart /> 
        </div>

        {/* Pesanan Terbaru */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Recent Orders</h3>
          <ul className="space-y-4">
            {recentOrders.map(order => (
              <li key={order.id} className="border-b pb-2 last:border-b-0">
                <p className="font-semibold">{order.id} - {order.customer}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{order.total}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'Shipped' ? 'bg-green-200 text-green-800' :
                      order.status === 'Processing' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-red-200 text-red-800'
                  }`}>{order.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;