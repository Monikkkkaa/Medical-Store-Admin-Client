import React from 'react';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, color = 'blue', trend, onClick }) => {
  const navigate = useNavigate();
  
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-100',
    green: 'bg-green-50 border-green-100',
    yellow: 'bg-yellow-50 border-yellow-100',
    red: 'bg-red-50 border-red-100',
    purple: 'bg-purple-50 border-purple-100',
  };

  const numberClasses = {
    blue: 'text-stone-600',
    green: 'text-green-600',
    yellow: 'text-orange-600',
    red: 'text-red-600',
    purple: 'text-purple-600',
  };

  const iconClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-orange-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (title === 'Low Stock Alerts') {
      navigate('/medicines?filter=lowstock');
    }
  };

  return (
    <div 
      className={`${onClick || title === 'Low Stock Alerts' ? 'cursor-pointer' : ''}`}
      onClick={handleClick}
    >
      <div className={`${colorClasses[color]} border p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-gray-600 text-sm font-medium mb-2">{title}</p>
            <p className={`text-3xl font-bold mb-2 ${numberClasses[color]}`}>{value}</p>
            {trend && (
              <div className="flex items-center text-xs">
                <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                  trend.type === 'up' 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-red-100 text-red-600'
                }`}>
                  {trend.type === 'up' ? '↗' : '↘'} {trend.value}%
                </span>
                <span className="ml-2 text-gray-500">vs last month</span>
              </div>
            )}
          </div>
          <div className={`${iconClasses[color]} p-3 rounded-lg`}>
            <Icon size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;