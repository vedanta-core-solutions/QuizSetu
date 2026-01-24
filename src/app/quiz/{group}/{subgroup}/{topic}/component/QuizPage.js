'use client';
import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import QuestionPage from './QuestionPage';

export default function QuizPage({ quizData }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (answer) => {
    const updated = [...answers];
    updated[currentIndex] = answer;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert('Quiz finished!'); // Replace with result screen
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <ProgressBar current={currentIndex + 1} total={quizData.length} />
      <QuestionPage
        question={quizData[currentIndex]}
        onAnswer={handleAnswer}
      />
      <button
        onClick={handleNext}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        {currentIndex === quizData.length - 1 ? 'Finish' : 'Next'}
      </button>
    </div>
  );
}
