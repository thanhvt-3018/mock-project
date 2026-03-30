"use client";

import type { Editor } from "@tiptap/react";
import { BoldIcon } from "@/components/ui/icons/BoldIcon";
import { ItalicIcon } from "@/components/ui/icons/ItalicIcon";
import { StrikethroughIcon } from "@/components/ui/icons/StrikethroughIcon";
import { ListOrderedIcon } from "@/components/ui/icons/ListOrderedIcon";
import { LinkIcon } from "@/components/ui/icons/LinkIcon";
import { QuoteIcon } from "@/components/ui/icons/QuoteIcon";

interface ToolbarButton {
  label: string;
  icon: React.ReactNode;
  action: (editor: Editor) => void;
  isActive: (editor: Editor) => boolean;
}

const toolbarButtons: ToolbarButton[] = [
  {
    label: "Bold",
    icon: <BoldIcon className="w-5 h-5" />,
    action: (editor) => editor.chain().focus().toggleBold().run(),
    isActive: (editor) => editor.isActive("bold"),
  },
  {
    label: "Italic",
    icon: <ItalicIcon className="w-5 h-5" />,
    action: (editor) => editor.chain().focus().toggleItalic().run(),
    isActive: (editor) => editor.isActive("italic"),
  },
  {
    label: "Strikethrough",
    icon: <StrikethroughIcon className="w-5 h-5" />,
    action: (editor) => editor.chain().focus().toggleStrike().run(),
    isActive: (editor) => editor.isActive("strike"),
  },
  {
    label: "Ordered List",
    icon: <ListOrderedIcon className="w-5 h-5" />,
    action: (editor) => editor.chain().focus().toggleOrderedList().run(),
    isActive: (editor) => editor.isActive("orderedList"),
  },
  {
    label: "Link",
    icon: <LinkIcon className="w-5 h-5" />,
    action: (editor) => {
      const previousUrl = editor.getAttributes("link").href;
      const url = window.prompt("URL", previousUrl);
      if (url === null) return;
      if (url === "") {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        return;
      }
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    },
    isActive: (editor) => editor.isActive("link"),
  },
  {
    label: "Blockquote",
    icon: <QuoteIcon className="w-5 h-5" />,
    action: (editor) => editor.chain().focus().toggleBlockquote().run(),
    isActive: (editor) => editor.isActive("blockquote"),
  },
];

export function EditorToolbar({ editor }: { editor: Editor | null }) {
  return (
    <div
      data-testid="editor-toolbar"
      className="flex items-center border border-[#998C5F] rounded-t-lg bg-white"
    >
      <div className="flex items-center gap-1 p-2">
        {toolbarButtons.map((btn) => (
          <button
            key={btn.label}
            type="button"
            aria-label={btn.label}
            onClick={() => editor && btn.action(editor)}
            className={`w-10 h-10 flex items-center justify-center rounded transition-colors duration-100 text-[#00101A]
              ${editor && btn.isActive(editor) ? "bg-[#00101A]/10" : "hover:bg-[#00101A]/5"}`}
          >
            {btn.icon}
          </button>
        ))}
      </div>
      <div className="ml-auto pr-4">
        <a
          href="#"
          className="text-sm font-bold text-[#998C5F] hover:underline font-[family-name:var(--font-montserrat)]"
        >
          Tiêu chuẩn cộng đồng
        </a>
      </div>
    </div>
  );
}
