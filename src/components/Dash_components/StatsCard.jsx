import React from 'react';

const StatsCard = ({ title, value, change, icon, color }) => {
  const iconColors = {
    blue: 'bg-blue-100',
    purple: 'bg-purple-100',
    orange: 'bg-orange-100'
  };

  const iconTextColors = {
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600'
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
          <p className="text-gray-400 text-xs mt-2">{change}</p>
        </div>
        <div className={`${iconColors[color]} ${iconTextColors[color]} p-3 rounded-lg`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
