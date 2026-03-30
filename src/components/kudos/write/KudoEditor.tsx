"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorToolbar } from "./EditorToolbar";

export function KudoEditor({
  content,
  onChange,
  charCount = 0,
}: {
  content: string;
  onChange: (html: string) => void;
  charCount?: number;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: false }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({
        placeholder:
          "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!",
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[200px] p-4 outline-none text-[#00101A] font-[family-name:var(--font-montserrat)]",
      },
    },
  });

  return (
    <div className="flex flex-col gap-1">
      <div data-testid="kudo-editor-wrapper">
        <EditorToolbar editor={editor} />
        <div className="border border-t-0 border-[#998C5F] rounded-b-lg bg-white overflow-hidden">
          <EditorContent editor={editor} />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-base font-bold leading-6 tracking-[0.15px] text-[#999] font-[family-name:var(--font-montserrat)]">
          Bạn có thể &quot;@ + tên&quot; để nhắc tới đồng nghiệp khác
        </p>
        <span
          data-testid="char-counter"
          className={`text-base font-bold leading-6 tracking-[0.15px] font-[family-name:var(--font-montserrat)] ${
            charCount >= 950 ? "text-[#CF1322]" : "text-[#999]"
          }`}
        >
          {charCount.toLocaleString("vi-VN")}/1.000
        </span>
      </div>
    </div>
  );
}
