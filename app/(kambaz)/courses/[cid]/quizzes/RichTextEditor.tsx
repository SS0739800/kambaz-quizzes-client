"use client";
// Rich text (WYSIWYG) editor used for question text (and can be used for quiz instructions).
// It is loaded with dynamic() and ssr: false because Quill needs the browser's document.
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  return (
    <div className="bg-white">
      <ReactQuill theme="snow" value={value} onChange={(html) => onChange(html)} />
    </div>
  );
}
