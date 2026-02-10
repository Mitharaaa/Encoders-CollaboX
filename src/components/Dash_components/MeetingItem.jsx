import React from 'react';

const MeetingItem = ({ title, time, attendees, status, team }) => {
  const statusColors = {
    'Discussion': 'bg-purple-100 text-purple-600',
    'Approval': 'bg-green-100 text-green-600',
    'Review': 'bg-blue-100 text-blue-600'
  };

  return (
    <div className="p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
        <span className={`${statusColors[status]} px-2 py-1 rounded text-xs font-medium`}>
          {status}
        </span>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{time}</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {attendees.map((attendee, index) => (
            <div key={index}>
              {attendee.type === 'office' ? (
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white">
                  <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                  {attendee.avatar ? (
                    <img src={attendee.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        {team && (
          <span className="text-xs text-gray-500">{team}</span>
        )}
      </div>
    </div>
  );
};

export default MeetingItem;
