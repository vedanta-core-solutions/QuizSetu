"use client";
import React, { useState } from "react";
import Link from "next/link";
import StatsDemo from "./statsDemo";
import MainButton from "./googleQuiz";
import RandomQuizzes from "./Random";

export default function Main({ children }) {
  const [exam, setExam] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");

  // Mock Data
  const data = {
    JEE: {
      Physics: ["Mechanics", "Optics", "Thermodynamics"],
      Chemistry: ["Organic", "Inorganic", "Physical"],
      Math: ["Algebra", "Calculus", "Probability"],
    },
    Main: {
      Physics: ["Kinematics", "Waves", "Modern Physics"],
      Chemistry: ["Redux", "Periodic Table", "Chemical Bonding"],
      Math: ["Trigonometry", "Matrices", "Statistics"],
    },
  };

  const subjects = exam ? Object.keys(data[exam]) : [];
  const topics = subject && exam ? data[exam][subject] : [];

  const resetSelections = () => {
    setExam("");
    setTopic("");
    setSubject("");
  };



  // Mock New Quizzes
  const newQuizzes = [
    "AI Quiz",
    "Data Science Basics",
    "Quantum Mechanics",
    "Organic Reactions",
    "Trigonometry Mastery",
    "Periodic Trends",
    "Linear Algebra",
    "Quantum Physic",
    "Calculus",
    "Quadratic Equations",
    "Geometry",
    "Statistics",
    "Math Differentiation",
    "Velocity-Physic",
    "Chemistry-Molecular",
  ];

  // Mock Testimonials
  const testimonials = [
    "🔥 Amazing platform, helped me crack concepts fast!",
    "💡 Best quiz site for JEE aspirants 🚀",
    "❤️ Love the UI & flow, QuizSetu is addictive!",
    "📚 Got 90% in practice, real exam felt easier!",
    "🙌 Thank you QuizSetu team for free learning!",
  ];

  // Mock Trusted By
  const trusted = [
    "IIT Delhi",
    "NIT Trichy",
    "Govt. of India",
    "BYJU'S",
    "Allen Institute",
    "IIT Mumbai",
    "IIT Kharagpur",
    "IIT Ranchi",
    "IIT Madras",
  ];

  return (
    <main className="mt-10 w-full flex flex-col items-center">
      {/* Main Flex Container */}
      <div className="flex w-full max-w-7xl gap-8 items-start">
        {/* Left Section */}
        <section className="flex-1 flex flex-col gap-6 border rounded-lg p-6 shadow">
          {/* Google Quiz */}
          <section className="w-full">
            <p className="text-center text-xl font-bold mb-3">Try Live Google Quiz</p>
            <MainButton />
          </section>

          {/* Select Exam & Topic */}
          <section className="w-full">
            <h2 className="text-4xl font-bold mb-4">📚 Select Exam & Topic 🚀🎯</h2>
            <div className="flex gap-4 mb-6 flex-wrap">
              <select
                value={exam}
                onChange={(e) => {
                  setExam(e.target.value);
                  setSubject("");
                  setTopic("");
                }}
                className="border p-2 rounded"
              >
                <option value="">Select Exam</option>
                <option value="JEE">JEE</option>
                <option value="Main">Main</option>
              </select>

              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setTopic("");
                }}
                className="border p-2 rounded"
                disabled={!exam}
              >
                <option value="">Select Subject</option>
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>

              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="border p-2 rounded"
                disabled={!subject}
              >
                <option value="">Select Topic</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <button
                onClick={resetSelections}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Reset
              </button>
            </div>

            {topic && (
              <div className="grid grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Link
                    key={i}
                    href={`/quiz/${exam}/${subject}/${topic}/${i + 1}`}
                    className="border rounded-lg p-10 text-center shadow hover:shadow-lg transition cursor-pointer"
                  >
                    {topic} Quiz {i + 1}
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Random Quizzes */}
          <section className="w-full">
         
            <RandomQuizzes />
          </section>
        </section>

        {/* Right Aside Section */}
     <aside className="w-72 sticky top-6 h-auto border rounded-lg shadow p-4 overflow-hidden">
  <h3 className="text-xl font-bold mb-3 text-center">🆕 Newly Added Quizzes</h3>
  <div className="space-y-3 mb-6">
    {newQuizzes.map((quiz, i) => (
      <Link
        key={i}
        href={`/quiz/${quiz.toLowerCase().replace(/\s+/g, "-")}`}
        className="block p-3 bg-blue-100 rounded shadow text-center hover:bg-blue-200 transition"
      >
        {quiz}
      </Link>
    ))}
  </div>
  <StatsDemo />
</aside>

      </div>

      {/* Testimonials */}
      <section className="mt-16 w-full max-w-6xl">
        <h2 className="text-2xl font-bold mb-4">💬 What Students Say</h2>
        <div className=" w-full flex gap-4 overflow-x-auto no-scrollbar">
          {testimonials.map((t, i) => (
            <div key={i} className="min-w-[250px] bg-yellow-100 p-4 rounded-lg shadow">
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* Trusted By */}
      <section className="mt-16 w-full max-w-6xl text-center">
        <h2 className="text-2xl font-bold mb-6">🤝 Trusted By</h2>
        <div className="flex justify-center gap-8 flex-wrap">
          {trusted.map((brand, i) => (
            <div key={i} className="px-6 py-3 bg-gray-100 rounded-lg shadow text-lg font-semibold">
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Custom CSS Animation */}
      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(-100%);
          }
        }
      `}</style>
      {children}
    </main>
  );
}
