"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";


export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full bg-white shadow px-6 py-3 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.png" alt="Quizetu Logo" width={40} height={40} />
        <span className="font-bold text-lg text-blue-600">
          QuizSetu - a bridge that connect knownledge to success
        </span>
      </Link>

      <div className="flex items-center gap-4">
        {!session ? (
          <>
          <nav>
            <Link
              href="/login"
              className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Login
            </Link>
            </nav>
            <Link
              href="/signup"
              className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Signup
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">{session.user.email}</span>
            <button
              onClick={() => signOut()}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
