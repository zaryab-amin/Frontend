import { RichTextEditor, Link } from "@mantine/tiptap";
import { Text, Modal, NumberInput, Button } from "@mantine/core";
import { useEditor } from "@tiptap/react";
import { useEffect, useState } from "react";
import Placeholder from "@tiptap/extension-placeholder";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Superscript from "@tiptap/extension-superscript";
import SubScript from "@tiptap/extension-subscript";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Image from "@tiptap/extension-image";

export default function CustomRichTextEditor({
  label,
  value = "",
  onChange,
  extensions = [],
  minHeight = "120px",
  maxHeight = "500px",
  error,
  className = "",
}) {
  const [contentHeight, setContentHeight] = useState(150);
  const [modalOpen, setModalOpen] = useState(false);
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Write your text here...",
      }),
      Link,
      Superscript,
      SubScript,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "table-fixed w-full border border-[#4b4b4b]",
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
      ...extensions,
    ],
    content: value,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange?.(html);
      const element = editor.view.dom;
      if (element) {
        const newHeight = Math.min(
          Math.max(parseInt(minHeight), element.scrollHeight),
          parseInt(maxHeight)
        );
        setContentHeight(newHeight);
      }
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  const darkStyles = `
    .mantine-RichTextEditor-root {
      background-color: #1A1A1B !important;
      border: 1px solid #4b4b4b !important;
      border-radius: 16px;
      color: #ffffff !important;
    }

    .mantine-RichTextEditor-toolbar {
      background-color: #1A1A1B !important;
      border-bottom: 1px solid #3a3a3a !important;
      padding: 6px;
    }

    .mantine-RichTextEditor-controlsGroup {
      background: transparent !important;
    }

    .mantine-RichTextEditor-control {
      color: #ffffff !important;
      background: transparent !important;
      border-radius: 8px !important;
      transition: all 0.2s ease !important;
    }
    .mantine-RichTextEditor-control:hover {
      background-color: #3a3a3a !important;
    }
    .mantine-RichTextEditor-control[data-active="true"] {
      background-color: #427A8A !important;
      color: #ffffff !important;
    }

    .mantine-RichTextEditor-content {
      background-color: #1A1A1B !important;
      color: #e5e5e5 !important;
      border-radius: 12px !important;
      padding: 10px !important;
      min-height: ${minHeight};
      max-height: ${maxHeight};
      overflow-y: auto;
    }

    .mantine-RichTextEditor-content table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    .mantine-RichTextEditor-content th,
    .mantine-RichTextEditor-content td {
      border: 1px solid #4b4b4b;
      padding: 8px;
      color: #ffffff;
      background-color: #1A1A1B;
    }
    .mantine-RichTextEditor-content th {
      background-color: #3a3a3a;
      font-weight: bold;
    }
    .mantine-RichTextEditor-content tr:hover td {
      background-color: #383838;
    }

    .mantine-RichTextEditor-content ul,
    .mantine-RichTextEditor-content ol {
      color: #ffffff !important;
      padding-left: 1.5rem;
    }

    .mantine-RichTextEditor-content a {
      color: #42728A !important;
      text-decoration: underline;
    }

    .mantine-RichTextEditor-content h1,
    .mantine-RichTextEditor-content h2,
    .mantine-RichTextEditor-content h3,
    .mantine-RichTextEditor-content h4 {
      color: #ffffff !important;
    }

    .mantine-RichTextEditor-content ul,
  .mantine-RichTextEditor-content ol {
    color: #ffffff !important;
    padding-left: 1.5rem !important;
    margin: 0.5rem 0 !important;
    list-style-position: outside !important;
  }

  .mantine-RichTextEditor-content ul {
    list-style-type: disc !important;
  }

  .mantine-RichTextEditor-content ol {
    list-style-type: decimal !important;
  }

  .mantine-RichTextEditor-content li {
    color: #e5e5e5 !important;
    margin: 4px 0 !important;
  }

  /* In case bullets are hidden by ::marker color */
  .mantine-RichTextEditor-content li::marker {
    color: #42728A !important; /* violet bullets to match theme */
  }
  `;

  return (
    <div className="relative mb-4">
      <style>{darkStyles}</style>

      {label && (
        <Text className="text-sm font-medium mb-2 text-white">{label}</Text>
      )}

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Table"
        centered
        styles={{
          content: {
            backgroundColor: "#1A1A1B",
            color: "white",
            borderRadius: 12,
          },
          header: {
            backgroundColor: "#1A1A1B",
            color: "white",
          },
        }}
      >
        <NumberInput
          label="Rows"
          value={rows}
          onChange={(val) => setRows(Number(val))}
          min={1}
          styles={{
            label: { color: "white" },
            input: {
              backgroundColor: "#3a3a3a",
              color: "white",
              borderColor: "#4b4b4b",
            },
          }}
        />
        <NumberInput
          label="Columns"
          value={cols}
          onChange={(val) => setCols(Number(val))}
          min={1}
          styles={{
            label: { color: "white" },
            input: {
              backgroundColor: "#3a3a3a",
              color: "white",
              borderColor: "#4b4b4b",
            },
          }}
        />
        <Button
          mt="md"
          fullWidth
          onClick={() => {
            editor?.commands.insertTable({ rows, cols, withHeaderRow: true });
            setModalOpen(false);
          }}
          style={{ backgroundColor: "#427A8A", color: "white", borderRadius: 8 }}
        >
          Insert Table
        </Button>
      </Modal>

      <RichTextEditor
        editor={editor}
        className={`transition-all duration-200 ${className}`}
        style={{
          border: error ? "2px solid #ff4d4d" : "1px solid #4b4b4b",
          borderRadius: "16px",
        }}
      >
        <RichTextEditor.Toolbar sticky stickyOffset={0}>
          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Bold />
            <RichTextEditor.Italic />
            <RichTextEditor.Underline />
            <RichTextEditor.Strikethrough />
            <RichTextEditor.ClearFormatting />
            <RichTextEditor.Code />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.H1 />
            <RichTextEditor.H2 />
            <RichTextEditor.H3 />
            <RichTextEditor.H4 />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Blockquote />
            <RichTextEditor.Hr />
            <RichTextEditor.BulletList />
            <RichTextEditor.OrderedList />
            <RichTextEditor.Subscript />
            <RichTextEditor.Superscript />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Link />
            <RichTextEditor.Unlink />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.AlignLeft />
            <RichTextEditor.AlignCenter />
            <RichTextEditor.AlignJustify />
            <RichTextEditor.AlignRight />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Undo />
            <RichTextEditor.Redo />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup style={{ background: "transparent", display: "flex", gap: "8px"}} >
            <Button
              variant="default"
              size="xs"
              style={{ backgroundColor: "#3a3a3a", color: "white", borderColor: "#4b4b4b" }}
              onClick={() => setModalOpen(true)}
            >
              ➕ Table
            </Button>
            <Button
              variant="default"
              size="xs"
              style={{ backgroundColor: "#3a3a3a", color: "white", borderColor: "#4b4b4b" }}
              onClick={() => editor?.commands.deleteTable()}
            >
              ❌ Delete Table
            </Button>
          </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>

        <RichTextEditor.Content />
      </RichTextEditor>

      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </div>
  );
}