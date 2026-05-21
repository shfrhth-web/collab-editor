"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { useEffect, useState } from "react";

import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import Underline from "@tiptap/extension-underline";
import CollaborationCursor from "@tiptap/extension-collaboration-cursor";
import Toolbar from "@/components/Toolbar";
import Highlight from "@tiptap/extension-highlight";
import Color from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import Image from "@tiptap/extension-image";

import { ydoc, provider } from "@/lib/yjs";

export default function Editor() {
  // 👤 USERNAME
  const [username, setUsername] = useState("Anonymous");

  // 👥 USERS STATE
  const [users, setUsers] = useState<any[]>([]);
  const [showUsers, setShowUsers] = useState(false);

  // 🎨 COLORS
  const colors = [
    "#ff4d4f",
    "#1890ff",
    "#52c41a",
    "#faad14",
    "#722ed1",
  ];

  // 🎨 RANDOM USER COLOR
  const [color] = useState(
    colors[Math.floor(Math.random() * colors.length)]
  );

  // 🔥 GET USERNAME
  useEffect(() => {
    const name = localStorage.getItem("user");

    if (name) {
      setUsername(name);
    }
  }, []);

  // 🔥 SET USER INTO YJS
  useEffect(() => {
    if (!provider) return;

    provider.awareness.setLocalStateField("user", {
      name: username,
      color,
    });
  }, [username, color]);

  // 🔥 TRACK USERS
  useEffect(() => {
    if (!provider) return;

    const awareness = provider.awareness;

    const updateUsers = () => {
      const states = Array.from(
        awareness.getStates().values()
      );

      setUsers(states);
    };

    awareness.on("change", updateUsers);

    updateUsers();

    return () => {
      awareness.off("change", updateUsers);
    };
  }, []);

  // 📝 EDITOR
  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      StarterKit.configure({
        history: false,
      }),

      Underline,
      Highlight,
      TextStyle,
      Color,
      Image,

      Collaboration.configure({
        document: ydoc,
      }),

      CollaborationCursor.configure({
        provider: provider!,
        user: {
          name: username,
          color,
        },
      }),
    ],
  });

  if (!editor) {
    return <div className="w-20 h-screen bg-white" />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* 🔝 TOP BAR */}
      <div className="w-full border-b bg-white shadow-sm flex items-center justify-between px-4 py-2">
        {/* TOOLBAR */}
        <Toolbar editor={editor} />

        {/* USER COUNT */}
        <div
          onClick={() => setShowUsers(!showUsers)}
          className="bg-black text-white px-3 py-1 rounded cursor-pointer"
        >
          👥 {users.length}
        </div>
      </div>

      {/* 👤 USER DROPDOWN */}
      {showUsers && (
        <div className="absolute right-4 top-14 bg-white shadow-lg rounded p-3 z-50">
          {users.map((u: any, i: number) => (
            <div
              key={i}
              className="flex items-center gap-2 py-1"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background:
                    u.user?.color || "#999",
                }}
              />

              {u.user?.name || "Anonymous"}
            </div>
          ))}
        </div>
      )}

      {/* ✍️ EDITOR AREA */}
      <div className="flex-1 flex justify-center overflow-auto p-6">
        <div className="w-full max-w-[800px] bg-white shadow-md rounded-lg p-10 min-h-[500px]">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}