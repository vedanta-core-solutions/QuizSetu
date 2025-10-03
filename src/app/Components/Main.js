"use client";
import React, { useState } from "react";
import Link from "next/link";
import StatsDemo from "./statsDemo";
import MainButton from "./googleQuiz";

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
      Chemistry: ["Redox", "Periodic Table", "Chemical Bonding"],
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

  // Random colors for background hover effects
  const colors = [
    "bg-red-200 hover:bg-gradient-to-r hover:from-red-400 hover:to-pink-400",
    "bg-blue-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-400",
    "bg-green-200 hover:bg-gradient-to-r hover:from-green-400 hover:to-emerald-400",
    "bg-yellow-200 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-400",
    "bg-purple-200 hover:bg-gradient-to-r hover:from-purple-400 hover:to-fuchsia-400",
    "bg-pink-200 hover:bg-gradient-to-r hover:from-pink-400 hover:to-rose-400",
    "bg-indigo-200 hover:bg-gradient-to-r hover:from-indigo-400 hover:to-blue-500",
    "bg-orange-200 hover:bg-gradient-to-r hover:from-orange-400 hover:to-red-400",
  ];
  //random quiz images random
  const randomImage = React.useMemo(() => Math.floor(Math.random() * 16) + 1, []);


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
      {/* Layout: Left & Right */}
      <div className="flex w-full max-w-7xl gap-8">
        {/* Left Section */}
         
        <section className="flex-1">
          <h2 className="text-4xl font-bold mb-4">📚 Select Exam & Topic 🚀🎯</h2>

          <div className="flex gap-4 mb-6">
            {/* Exam */}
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

            {/* Subject */}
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

            {/* Topic */}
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

          {/* Quiz Grid */}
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

          {/* Random Quizzes Section with Images */}
          <section className="w-full max-w-6xl mt-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="animate-pulse text-red-500 text-3xl">🔥</span>
              <span>Random Quizzes</span>
            </h2>

            <div className="grid grid-cols-4 gap-6">
              {Array.from({ length: 16 }).map((_, i) => (
                <Link
                  key={i}
                  href={`/quiz/random/${i + 1}`}
                  className={`border rounded-lg p-4 text-center shadow transition cursor-pointer duration-300 ${colors[i % colors.length]} flex flex-col items-center justify-center`}
                >
                  {/* Quiz Image / Logo */}
<img
  src={`/quiz-icons/quiz-${Math.floor(Math.random() * 16) + 1}.webp`}
  alt={`Random Quiz ${i + 1}`}
  className="w-20 h-20 object-contain mb-3"
/>

                  {/* Quiz Title */}
                  <span className="font-semibold text-lg">Random Quiz {i + 1}</span>
                </Link>
              ))}
            </div>
          </section>

          <br />
           <section className="w-full items-center max-w-6xl">
            <p className="text-center text-xl font-bold mb-3">Try Live Google Quiz</p>
            <MainButton />
          </section>
        </section>
      

        {/* Right Aside Section */}
        <aside className="mt-45 w-70 h-140 border rounded-lg shadow p-4 overflow-hidden relative">
          <h3 className="text-xl font-bold mb-3 text-center">🆕 Newly Added Quizzes</h3>
          <div className="w-full h-90 overflow-hidden relative">
            <div className="w-full absolute animate-[scrollUp_40s_linear_infinite] space-y-3">
              {newQuizzes.map((quiz, i) => (
                <div key={i} className="p-3 bg-blue-100 rounded shadow text-center">
                  {quiz}
                </div>
              ))}
              {/* duplicate for smooth loop */}
              {newQuizzes.map((quiz, i) => (
                <div key={`dup-${i}`} className="p-3 bg-blue-100 rounded shadow text-center">
                  {quiz}
                </div>
              ))}
            </div>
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
