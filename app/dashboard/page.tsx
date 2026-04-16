"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Content = {
    id: string;
    template: string;
    output: string;
    createdAt: string;
};

export default function Dashboard() {
  const router = useRouter();
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        setContents(data);
        setLoading(false);
      });
  }, []);

    async function handleDelete(id: string) {
    await fetch("/api/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setContents((prev) => prev.filter((c) => c.id !== id));
  }

    async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Your Generations</h1>
        <div className="flex gap-3">
          <Link
            href="/generate"
            className="bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition"
          >
            + New
          </Link>
          <button
            onClick={handleLogout}
            className="border border-gray-600 px-4 py-2 rounded-md text-sm hover:border-gray-400 transition"
          >
            Log out
          </button>
        </div>
      </div>

      {loading && <p className="text-gray-400">Loading...</p>}

      {!loading && contents.length === 0 && (
        <div className="text-center text-gray-400 mt-20">
          <p className="mb-4">No generations yet.</p>
          <Link href="/generate" className="text-white underline">
            Create your first one
          </Link>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {contents.map((c) => (
          <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400 uppercase tracking-wide">{c.template}</span>
              <span className="text-xs text-gray-600">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-gray-200 whitespace-pre-wrap line-clamp-4">{c.output}</p>
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => navigator.clipboard.writeText(c.output)}
                className="text-xs text-gray-400 hover:text-white transition"
              >
                Copy
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="text-xs text-red-400 hover:text-red-300 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

