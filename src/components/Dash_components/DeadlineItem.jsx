import React from 'react';

const DeadlineItem = ({ title, department, priority, iconType, iconColor }) => {
  const priorityColors = {
    'Urgent': 'bg-red-100 text-red-600',
    'High': 'bg-orange-100 text-orange-600',
    'Medium': 'bg-yellow-100 text-yellow-600',
    'Low': 'bg-blue-100 text-blue-600'
  };

  const iconBgColors = {
    'red': 'bg-red-50 text-red-500',
    'orange': 'bg-orange-50 text-orange-500',
    'yellow': 'bg-yellow-50 text-yellow-500',
    'blue': 'bg-blue-50 text-blue-500'
  };

  const getIcon = () => {
    if (iconType === 'alert-triangle') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      );
    } else if (iconType === 'bell') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      );
    } else if (iconType === 'document') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    }
    // Default alert-circle
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  };

  return (
    <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
      <div className={`${iconBgColors[iconColor]} p-2 rounded-lg`}>
        {getIcon()}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-medium text-gray-900">{title}</h4>
        <p className="text-xs text-gray-500 mt-1">{department}</p>
      </div>
      <span className={`${priorityColors[priority]} px-3 py-1 rounded-full text-xs font-medium`}>
        {priority}
      </span>
    </div>
  );
};

export default DeadlineItem;
