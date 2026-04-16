"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { templates } from "@/templates";

export default function Generate() {
  const router = useRouter();
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const template = templates.find((t) => t.id === templateId)!;

  async function handleGenerate() {
    setLoading(true);
    setOutput("");
    setSaved(false);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ templateId, inputs }),
    });

    if (!res.ok || !res.body) {
      setOutput("Something went wrong.");
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let full = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      full += chunk;
      setOutput(full);
    }

    setLoading(false);
  }

  async function handleSave() {
    await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ template: templateId, inputs, output }),
    });
    setSaved(true);
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Generate Content</h1>
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-gray-400 hover:text-white transition"
        >
          ← Dashboard
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <div>
          <label className="text-sm text-gray-400 mb-1 block">Content Type</label>
          <select
            value={templateId}
            onChange={(e) => {
              setTemplateId(e.target.value as typeof templateId);
              setInputs({});
              setOutput("");
              setSaved(false);
            }}
            className="w-full bg-gray-900 border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:border-white"
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {template.fields.map((field) => (
          <div key={field.name}>
            <label className="text-sm text-gray-400 mb-1 block">{field.label}</label>
            <input
              type="text"
              placeholder={field.placeholder}
              value={inputs[field.name] ?? ""}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, [field.name]: e.target.value }))
              }
              className="w-full bg-gray-900 border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:border-white"
            />
          </div>
        ))}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-white text-black py-2 rounded-md font-medium hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

        {output && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 mt-2">
            <p className="text-sm text-gray-200 whitespace-pre-wrap">{output}</p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs text-gray-400 hover:text-white transition"
              >
                Copy
              </button>
              <button
                onClick={handleSave}
                disabled={saved}
                className="text-xs text-green-400 hover:text-green-300 transition disabled:opacity-50"
              >
                {saved ? "Saved!" : "Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}