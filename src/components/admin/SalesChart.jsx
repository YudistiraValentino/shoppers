import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';

// Data dummy untuk penjualan 7 hari terakhir
const salesData = [
  { day: 'Sen', revenue: 2400 },
  { day: 'Sel', revenue: 1398 },
  { day: 'Rab', revenue: 9800 },
  { day: 'Kam', revenue: 3908 },
  { day: 'Jum', revenue: 4800 },
  { day: 'Sab', revenue: 3800 },
  { day: 'Min', revenue: 4300 },
];

const SalesChart = () => {
  return (
    // ResponsiveContainer membuat chart menyesuaikan ukuran parent div-nya
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={salesData}
        margin={{
          top: 5, right: 30, left: 20, bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip wrapperClassName="rounded-md shadow-md" />
        <Legend />
        {/* 'Bar' ini yang akan beranimasi dari bawah ke atas secara default */}
        <Bar dataKey="revenue" fill="#1f2937" animationDuration={1500} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;