
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1 text-slate-600">
        <span className="text-base font-medium">進捗</span>
        <span className="text-sm font-medium">{current} / {total}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div 
          className="bg-sky-600 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
