"use client";
import { useRouter } from "next/navigation";

export default function MainButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/quiz/google/live")}
      className="border rounded-lg p-10 text-center shadow hover:shadow-lg transition cursor-pointer block w-64 mx-auto"
    >
      Try Google Quiz
    </button>
  );
}
