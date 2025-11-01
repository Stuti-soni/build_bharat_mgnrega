import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ExpenditureChart = ({ data }) => {
  const chartData = data.map(record => ({
    month: record.month,
    expenditure: (record.expenditure || 0) / 100000 // Convert to Lakhs
  }));

  const formatCurrency = (value) => {
    return `₹${value.toFixed(2)} L`;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis 
          dataKey="month" 
          stroke="#666"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#666"
          style={{ fontSize: '12px' }}
          tickFormatter={(value) => `₹${value}L`}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #ccc', 
            borderRadius: '8px',
            fontSize: '14px'
          }}
          formatter={(value) => formatCurrency(value)}
          labelFormatter={(label) => `Month: ${label}`}
        />
        <Bar 
          dataKey="expenditure" 
          fill="#a855f7" 
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ExpenditureChart;
