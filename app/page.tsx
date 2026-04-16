import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <h1 className="text-5xl font-bold mb-4 tracking-tight">CopyForge</h1>
      <p className="text-gray-400 text-lg mb-8 max-w-md">
        AI-generated content for LinkedIn posts, cold emails, tweet threads, and more.
      </p>
      <div className="flex gap-4">
        <Link
          href="/signup"
          className="bg-white text-black px-6 py-2 rounded-md font-medium hover:bg-gray-200 transition"
        >
          Get Started
        </Link>
        <Link
          href="/login"
          className="border border-gray-600 px-6 py-2 rounded-md font-medium hover:border-gray-400 transition"
        >
          Log In
        </Link>
      </div>
    </main>
  );
}