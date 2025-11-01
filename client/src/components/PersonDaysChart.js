import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PersonDaysChart = ({ data }) => {
  const chartData = data.map(record => ({
    month: record.month,
    days: record.personDays || 0
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis 
          dataKey="month" 
          stroke="#666"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#666"
          style={{ fontSize: '12px' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #ccc', 
            borderRadius: '8px',
            fontSize: '14px'
          }}
          formatter={(value) => [value.toLocaleString(), 'Person Days']}
        />
        <Line 
          type="monotone" 
          dataKey="days" 
          stroke="#22c55e" 
          strokeWidth={3}
          dot={{ fill: '#22c55e', r: 5 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PersonDaysChart;
