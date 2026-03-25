'use- client'
import Link from 'next/link';

export default function Home() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
        <div className="max-w-md text-center px-6 py-6">
          <h1 className="text-7xl font-bold tracking-tight text-white mb-3">
            SpendWise
          </h1>
          <p className="text-2xl text-slate mb-10">Track your money simply</p>
          <p className="text-lg text-slate-400 mb-12 leading-relaxed">
            A clean and simple personal finance tracker.
            <br />
            Log your income and expenses with ease.
          </p>
          <div className="space-y-4">
            <Link
              className="block w-full bg-indigo-600 hover: bg-indigo-700 text-white font-semibold py-4 rounded-2xl text-lgtransition-all active: scale-95"
              href={"/login"}
            >
              Sign-In
            </Link>
            <Link
              className="block w-full bg-indigo-600 hover: bg-indigo-700 text-white font-semibold py-4 rounded-2xl text-lgtransition-all active: scale-95"
              href={"/signup"}
            >
              Sign-Up
            </Link>
          </div>
          <p className="text-xs text-slate-500 mt-16">
            Built with Next.js 15 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    );
}