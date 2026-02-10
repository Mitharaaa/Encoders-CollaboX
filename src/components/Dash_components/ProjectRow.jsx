import React from 'react';

const ProjectRow = ({ name, status, lastUpdated, team }) => {
  const statusColors = {
    'Active': 'bg-green-100 text-green-600',
    'Paused': 'bg-orange-100 text-orange-600',
    'Completed': 'bg-blue-100 text-blue-600',
    'On Hold': 'bg-gray-100 text-gray-600'
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="py-4 px-4">
        <span className="text-sm text-gray-900">{name}</span>
      </td>
      <td className="py-4 px-4">
        <span className={`${statusColors[status]} px-3 py-1 rounded-full text-xs font-medium`}>
          {status}
        </span>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm text-gray-500">{lastUpdated}</span>
      </td>
      <td className="py-4 px-4">
        <div className="flex -space-x-2">
          {team.map((member, index) => (
            <div key={index} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
              {member.avatar ? (
                <img src={member.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500"></div>
              )}
            </div>
          ))}
        </div>
      </td>
      <td className="py-4 px-4 text-center">
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </td>
    </tr>
  );
};

export default ProjectRow;
