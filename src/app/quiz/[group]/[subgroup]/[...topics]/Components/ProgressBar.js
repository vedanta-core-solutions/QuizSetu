"use client";

export default function ProgressBar({ currentIndex, total, timer }) {
  const progressPercent = ((currentIndex + 1) / total) * 100;
  const progressColor =
    progressPercent < 30 ? "bg-red-500" : progressPercent < 70 ? "bg-yellow-400" : "bg-green-500";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-3">
      <p className="text-lg font-semibold">
        Question {currentIndex + 1} / {total}
      </p>
      <div className="flex-1 h-3 bg-gray-200 rounded overflow-hidden mx-3">
        <div
          className={`h-full ${progressColor} transition-all duration-500`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <p className="text-lg font-semibold">{timer}s</p>
    </div>
  );
}
