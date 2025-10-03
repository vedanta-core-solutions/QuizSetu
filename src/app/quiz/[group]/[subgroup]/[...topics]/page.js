"use client";

import { useState, useEffect } from "react";
import QuestionCard from "./Components/QuestionCard";

export default function QuizPage({ params }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  // Handle multi-slug topics
  const topicSlug = params.topics
    ? Array.isArray(params.topics)
      ? params.topics.join("/")
      : params.topics
    : "";

  const cleanGroup = params.group.replace(/-/g, " ");
  const cleanSubgroup = params.subgroup.replace(/-/g, " ");
  const cleanTopic = topicSlug.replace(/-/g, " ");

  useEffect(() => {
    if (!topicSlug) return;

    fetch("/api/quiz")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(
          q =>
            q.group.toLowerCase() === cleanGroup.toLowerCase() &&
            q.subgroup.toLowerCase() === cleanSubgroup.toLowerCase() &&
            q.topic.toLowerCase() === cleanTopic.toLowerCase()
        );

        // Shuffle and limit to 5 questions
        const shuffled = [...filtered].sort(() => 0.5 - Math.random());
        setQuestions(shuffled.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [cleanGroup, cleanSubgroup, cleanTopic, topicSlug]);

  const handleSelectAnswer = answer => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === questions[currentIndex].answer) {
      setScore(prev => prev + 1);
    }
    setSelectedAnswer("");
    setCurrentIndex(prev => prev + 1);
  };

  if (!topicSlug) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500 font-semibold">Please select a topic to start the quiz.</p>
      </div>
    );
  }

  if (loading) {
    return <p className="text-center mt-10">Loading quiz...</p>;
  }

  if (questions.length === 0) {
    return <p className="text-center mt-10">No questions found for this topic.</p>;
  }

  if (currentIndex >= questions.length) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold">Quiz Completed!</h2>
        <p className="mt-4 text-lg">
          Your Score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Quiz: {cleanTopic}
      </h1>

      <QuestionCard
        question={questions[currentIndex]}
        selectedAnswer={selectedAnswer}
        onSelectAnswer={handleSelectAnswer}
      />

      <div className="text-center mt-6">
        <button
          onClick={handleNext}
          disabled={!selectedAnswer}
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {currentIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}
        </button>
      </div>
    </div>
  );
}
