import React, { useState } from 'react';
import { studyGuideData } from './data/studyData';
import { StudyItem, StudyPhase } from './types';
import ProgressBar from './components/ProgressBar';
import StudyCard from './components/StudyCard';

const App: React.FC = () => {
  const [studyData] = useState<StudyItem[]>(studyGuideData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<StudyPhase>('learn');

  const handleNext = () => {
    if (phase === 'learn') {
      setPhase('quiz');
    } else if (phase === 'quiz') {
      setPhase('answer');
    } else if (phase === 'answer') {
      if (currentIndex < studyData.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setPhase('learn');
      } else {
        // End of the session
        setCurrentIndex(studyData.length); // To show completion screen
      }
    }
  };
  
  const handleRestart = () => {
      setCurrentIndex(0);
      setPhase('learn');
  };

  const renderContent = () => {
    if (studyData.length === 0) {
      return (
        <div className="text-center">
            <h2 className="text-xl font-bold">学習コンテンツが見つかりません。</h2>
        </div>
      );
    }
    if (currentIndex >= studyData.length) {
      return (
        <div className="text-center p-10 bg-white rounded-xl shadow-lg flex flex-col items-center">
            <i className="fa-solid fa-award text-yellow-500 text-6xl mb-4"></i>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">お疲れ様でした！</h2>
            <p className="text-slate-600 mb-6">すべての学習項目を完了しました。</p>
            <button
            onClick={handleRestart}
            className="flex items-center space-x-2 px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-transform hover:scale-105"
            >
              <i className="fa-solid fa-rotate-right"></i>
              <span>もう一度挑戦する</span>
            </button>
        </div>
      );
    }
    
    const currentItem = studyData[currentIndex];
    
    let buttonText = '';
    let buttonIcon = '';
    if (phase === 'learn') {
      buttonText = '問題を解く';
      buttonIcon = 'fa-arrow-right';
    } else if (phase === 'quiz') {
      buttonText = '答えを見る';
      buttonIcon = 'fa-eye';
    } else {
      buttonText = '次のトピックへ';
      buttonIcon = 'fa-forward';
    }

    return (
      <div className="w-full max-w-2xl space-y-8">
        <ProgressBar current={currentIndex + 1} total={studyData.length} />
        <StudyCard item={currentItem} phase={phase} />
        <div className="flex justify-center">
          <button
            onClick={handleNext}
            className="flex items-center space-x-3 px-10 py-4 bg-sky-600 text-white text-lg font-bold rounded-full shadow-lg hover:bg-sky-700 transition-all duration-200 transform hover:scale-105"
          >
            <span>{buttonText}</span>
            <i className={`fa-solid ${buttonIcon}`}></i>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col items-center justify-center p-4 sm:p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800">
          基本情報技術者試験<span className="text-sky-600">集中学習</span>
        </h1>
        <p className="mt-2 text-slate-500">「学ぶ → 解く」サイクルで知識を定着させよう</p>
      </header>
      <main className="w-full flex justify-center">
        {renderContent()}
      </main>
      <footer className="text-center mt-8 text-slate-400 text-sm">
        <p>FE Exam Prep App</p>
      </footer>
    </div>
  );
};

export default App;
