import React from 'react';

const StatusCard = ({ 
  title, 
  value, 
  icon, 
  detail, 
  color, 
  progress 
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return 'from-green-900/50 to-green-800/30 border-green-700/50';
      case 'blue':
        return 'from-blue-900/50 to-blue-800/30 border-blue-700/50';
      case 'purple':
        return 'from-purple-900/50 to-purple-800/30 border-purple-700/50';
      case 'indigo':
        return 'from-indigo-900/50 to-indigo-800/30 border-indigo-700/50';
      case 'yellow':
        return 'from-yellow-900/50 to-yellow-800/30 border-yellow-700/50';
      case 'red':
        return 'from-red-900/50 to-red-800/30 border-red-700/50';
      default:
        return 'from-blue-900/50 to-blue-800/30 border-blue-700/50';
    }
  };

  const getProgressColor = () => {
    switch (color) {
      case 'green':
        return 'bg-green-500';
      case 'blue':
        return 'bg-blue-500';
      case 'purple':
        return 'bg-purple-500';
      case 'indigo':
        return 'bg-indigo-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className={`bg-gradient-to-br ${getColorClasses()} rounded-xl p-4 shadow-lg border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-sm font-medium text-gray-300">{title}</h4>
        <div className="p-2 rounded-lg bg-gray-800/50">{icon}</div>
      </div>
      <div className="mb-3">
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs text-gray-400">{detail}</p>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
        <div 
          className={`${getProgressColor()} h-1.5 rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatusCard;
