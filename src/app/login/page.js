"use client";

import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <main className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

      <input type="text" placeholder="Email" className="w-full p-2 border rounded mb-4" />
      <input type="text" placeholder="Name" className="w-full p-2 border rounded mb-4" />

      <button
        onClick={() => signIn("credentials", { email: "demo@example.com" })}
        className="w-full p-2 bg-blue-600 text-white rounded"
      >
        Login (Demo)
      </button>
    </main>
  );
}
