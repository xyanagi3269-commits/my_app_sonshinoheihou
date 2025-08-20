
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-sky-600"></div>
      <p className="text-sky-700 font-semibold">学習コンテンツを生成中...</p>
      <p className="text-slate-500 text-sm">AIがあなた専用の教材を作成しています。少々お待ちください。</p>
    </div>
  );
};

export default LoadingSpinner;
