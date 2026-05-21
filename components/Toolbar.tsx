"use client";

import { Editor } from "@tiptap/react";

import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
  Image as ImageIcon,
  List,
  ListOrdered,
  Highlighter,
} from "lucide-react";

type Props = {
  editor: Editor | null;
};

function Button({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 flex items-center justify-center rounded-md border
      hover:bg-gray-100 transition
      ${
        active
          ? "bg-gray-200 border-gray-400"
          : "border-gray-200"
      }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return (
    <div className="w-px h-6 bg-gray-300 mx-2" />
  );
}

export default function Toolbar({
  editor,
}: Props) {
  if (!editor) return null;

  const addImage = () => {
    const url = prompt("Enter image URL");

    if (url) {
      editor
        .chain()
        .focus()
        .setImage({ src: url })
        .run();
    }
  };

  return (
    <div className="w-full bg-white border-b shadow-sm px-4 py-2 flex items-center gap-2 overflow-x-auto">
      {/* TEXT */}
      <Button
        active={editor.isActive("bold")}
        onClick={() =>
          editor.chain().focus().toggleBold().run()
        }
      >
        <Bold size={18} />
      </Button>

      <Button
        active={editor.isActive("italic")}
        onClick={() =>
          editor.chain().focus().toggleItalic().run()
        }
      >
        <Italic size={18} />
      </Button>

      <Button
        active={editor.isActive("underline")}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleUnderline()
            .run()
        }
      >
        <Underline size={18} />
      </Button>

      {/* HIGHLIGHT */}
      <Button
        active={editor.isActive("highlight")}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHighlight()
            .run()
        }
      >
        <Highlighter size={18} />
      </Button>

      <Divider />

      {/* HEADINGS */}
      <Button
        active={editor.isActive("heading", {
          level: 1,
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 1 })
            .run()
        }
      >
        <Heading1 size={18} />
      </Button>

      <Button
        active={editor.isActive("heading", {
          level: 2,
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 2 })
            .run()
        }
      >
        <Heading2 size={18} />
      </Button>

      <Button
        active={editor.isActive("heading", {
          level: 3,
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 3 })
            .run()
        }
      >
        <Heading3 size={18} />
      </Button>

      <Divider />

      {/* LISTS */}
      <Button
        active={editor.isActive("bulletList")}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleBulletList()
            .run()
        }
      >
        <List size={18} />
      </Button>

      <Button
        active={editor.isActive("orderedList")}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleOrderedList()
            .run()
        }
      >
        <ListOrdered size={18} />
      </Button>

      <Divider />

      {/* HISTORY */}
      <Button
        onClick={() =>
          editor.chain().focus().undo().run()
        }
      >
        <Undo size={18} />
      </Button>

      <Button
        onClick={() =>
          editor.chain().focus().redo().run()
        }
      >
        <Redo size={18} />
      </Button>

      <Divider />

      {/* COLOR */}
      <input
        type="color"
        onChange={(e) => {
          editor
            .chain()
            .focus()
            .setColor(e.target.value)
            .run();
        }}
        className="w-10 h-10 border rounded cursor-pointer"
      />

      <Divider />

      {/* IMAGE */}
      <Button onClick={addImage}>
        <ImageIcon size={18} />
      </Button>
    </div>
  );
}