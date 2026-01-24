'use client';
import { useEffect, useState } from "react";
import ProgressBar from "./component/ProgressBar";
import QuestionPage from "./component/QuestionPage";

export default function QuizClient({ group, subgroup, topic }) {
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const cleanGroup = group.replace(/-/g, " ");
  const cleanSubgroup = subgroup.replace(/-/g, " ");
  const cleanTopic = topic.replace(/-/g, " ");

  useEffect(() => {
    fetch("/api/random")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(
          q =>
            q.group.toLowerCase() === cleanGroup.toLowerCase() &&
            q.subgroup.toLowerCase() === cleanSubgroup.toLowerCase() &&
            q.topic.toLowerCase() === cleanTopic.toLowerCase()
        );
        setQuizData(filtered);
        setLoading(false);
      })
      .catch(console.error);
  }, [cleanGroup, cleanSubgroup, cleanTopic]);

  const handleAnswer = (answer) => {
    const updated = [...answers];
    updated[currentIndex] = answer;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Quiz finished, show results
      const score = quizData.reduce((acc, q, idx) => {
        const correct = Array.isArray(q.answer)
          ? q.answer.sort().join(",") === (answers[idx] || []).sort().join(",")
          : (answers[idx] || "").toString().trim().toLowerCase() === q.answer.toString().trim().toLowerCase();
        return acc + (correct ? 1 : 0);
      }, 0);
      alert(`Quiz Finished! Your Score: ${score} / ${quizData.length}`);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading quiz...</p>;
  if (!quizData.length) return <p className="text-center mt-10">No quiz found.</p>;

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <ProgressBar current={currentIndex + 1} total={quizData.length} />
      <QuestionPage
        question={quizData[currentIndex]}
        onAnswer={handleAnswer}
      />
      <button
        onClick={handleNext}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition w-full"
      >
        {currentIndex === quizData.length - 1 ? 'Finish' : 'Next'}
      </button>
    </div>
  );
}
