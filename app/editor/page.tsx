"use client";

import Editor from "@/components/Editor";

export default function EditorPage() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        Real-time Collaborative Editor
      </h1>

      <Editor />
    </main>
  );
}