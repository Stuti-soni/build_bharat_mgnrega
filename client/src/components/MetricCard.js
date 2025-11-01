import React from 'react';

const MetricCard = ({ icon, title, value, subtitle, trend, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    purple: 'bg-purple-50 border-purple-200',
    orange: 'bg-orange-50 border-orange-200'
  };

  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  const trendIcon = trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';

  return (
    <div className={`rounded-lg shadow-md p-6 border-2 ${colorClasses[color] || colorClasses.blue} transition-transform hover:scale-105`}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        {trend && (
          <span className={`text-2xl ${trendColor}`} title={trend === 'up' ? 'Improving' : 'Declining'}>
            {trendIcon}
          </span>
        )}
      </div>
      <h3 className="text-sm font-semibold text-gray-600 mb-1">{title}</h3>
      <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">{value}</p>
      {subtitle && (
        <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
      )}
    </div>
  );
};

export default MetricCard;
