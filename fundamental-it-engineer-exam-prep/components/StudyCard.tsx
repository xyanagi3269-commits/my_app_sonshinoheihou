
import React from 'react';
import { StudyItem, StudyPhase } from '../types';

interface StudyCardProps {
  item: StudyItem;
  phase: StudyPhase;
}

const CardHeader: React.FC<{ icon: string, title: string, topic: string }> = ({ icon, title, topic }) => (
  <div className="mb-4">
    <div className="flex items-center space-x-3">
      <div className="bg-sky-100 text-sky-700 rounded-full p-2">
        <i className={`fa-solid ${icon} fa-lg`}></i>
      </div>
      <div>
        <p className="text-sm font-semibold text-sky-700">{title}</p>
        <h2 className="text-2xl font-bold text-slate-800">{topic}</h2>
      </div>
    </div>
    <hr className="mt-4"/>
  </div>
);

const StudyCard: React.FC<StudyCardProps> = ({ item, phase }) => {
  const cardContent = () => {
    switch (phase) {
      case 'learn':
        return (
          <>
            <CardHeader icon="fa-book-open" title="学習" topic={item.topic} />
            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{item.explanation}</p>
          </>
        );
      case 'quiz':
        return (
          <>
            <CardHeader icon="fa-lightbulb" title="問題" topic={item.topic} />
            <p className="text-slate-700 text-lg font-medium leading-relaxed">{item.question}</p>
          </>
        );
      case 'answer':
        return (
          <>
            <CardHeader icon="fa-check-circle" title="解答" topic={item.topic} />
            <div className="space-y-4">
              <p className="text-slate-500 text-md leading-relaxed">{item.question}</p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-bold text-green-800 leading-relaxed whitespace-pre-wrap">{item.answer}</p>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 transition-all duration-300 min-h-[24rem] flex flex-col justify-center">
      {cardContent()}
    </div>
  );
};

export default StudyCard;
