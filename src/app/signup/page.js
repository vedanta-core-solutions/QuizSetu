"use client";

export default function Signup() {
  return (
    <main className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold text-center mb-6">Signup</h1>
      <input type="text" placeholder="Username" className="w-full p-2 border rounded mb-4" />
      <input type="text" placeholder="Email" className="w-full p-2 border rounded mb-4" />
      <input type="password" placeholder="Password" className="w-full p-2 border rounded mb-4" />

      <button className="w-full p-2 bg-green-500 text-white rounded">Signup (Demo)</button>
    </main>
  );
}
