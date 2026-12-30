"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  Alignment, Autoformat, AutoImage, AutoLink, BlockQuote, Bold, ClassicEditor, Code, CodeBlock, Essentials,
  FileRepository, FindAndReplace, Fullscreen, Heading, Highlight, HorizontalLine, ImageBlock, ImageCaption, ImageInline,
  ImageInsert, ImageResize, ImageStyle, ImageTextAlternative, ImageToolbar, ImageUpload, Indent, Italic, Link, LinkImage,
  List, ListProperties, MediaEmbed, Notification, Paragraph, PasteFromOffice, PictureEditing, RemoveFormat, SpecialCharacters,
  SpecialCharactersEssentials, Strikethrough, Subscript, Superscript, Table, TableCaption, TableToolbar,
  TextTransformation, Underline, WordCount,
  type Editor, type EditorConfig, type FileLoader, type UploadAdapter,
} from "ckeditor5";
import { useMemo, useRef } from "react";
import "ckeditor5/ckeditor5.css";
import "../blog/post-body.css";
import "./editor.css";
import { uploadImage } from "./uploadImage";

/* Whatever is switched on here must also be allowed in lib/blog/content.ts, which cleans the HTML on
   save. Text colour and font plugins are left out on purpose: text pasted from Word would keep its
   black colour and be invisible on the site's dark background. */

function uploads(editor: Editor) {
  editor.plugins.get(FileRepository).createUploadAdapter = (loader: FileLoader): UploadAdapter => ({
    async upload() {
      const file = await loader.file;
      if (!file) throw new Error("Choose an image first.");
      try {
        return { default: await uploadImage(file) };
      } catch (err) {
        throw (err as Error).message; // CKEditor shows a rejected string to the author
      }
    },
  });
}

const config: EditorConfig = {
  plugins: [
    Alignment, Autoformat, AutoImage, AutoLink, BlockQuote, Bold, Code, CodeBlock, Essentials, FindAndReplace, Fullscreen,
    Heading, Highlight, HorizontalLine, ImageBlock, ImageCaption, ImageInline, ImageInsert, ImageResize, ImageStyle,
    ImageTextAlternative, ImageToolbar, ImageUpload, Indent, Italic, Link, LinkImage, List, ListProperties, MediaEmbed,
    Notification, Paragraph, PasteFromOffice, PictureEditing, RemoveFormat, SpecialCharacters, SpecialCharactersEssentials,
    Strikethrough, Subscript, Superscript, Table, TableCaption, TableToolbar, TextTransformation, Underline, WordCount,
  ],
  extraPlugins: [uploads],
  toolbar: {
    items: [
      "undo", "redo", "|", "heading", "|", "bold", "italic", "underline", "strikethrough",
      { label: "More formatting", icon: "threeVerticalDots", items: ["highlight", "superscript", "subscript", "code", "removeFormat"] },
      "|", "link", "insertImage", "mediaEmbed", "insertTable", "blockQuote", "|",
      "bulletedList", "numberedList", "outdent", "indent", "alignment", "|",
      "horizontalLine", "codeBlock", "specialCharacters", "findAndReplace", "fullscreen",
    ],
    shouldNotGroupWhenFull: true,
  },
  heading: {
    // No "Heading 1": the post title is the page's only h1.
    options: [
      { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
      { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
      { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
      { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
    ],
  },
  highlight: {
    options: [
      { model: "gold", class: "marker-gold", title: "Gold marker", color: "#f8d193", type: "marker" },
      { model: "blue", class: "marker-blue", title: "Blue marker", color: "#9fd0f5", type: "marker" },
      { model: "green", class: "marker-green", title: "Green marker", color: "#b5e3b9", type: "marker" },
    ],
  },
  image: {
    insert: { integrations: ["upload"] },
    toolbar: [
      "imageStyle:inline", "imageStyle:wrapText", "imageStyle:breakText", "|",
      "toggleImageCaption", "imageTextAlternative", "linkImage", "|", "resizeImage",
    ],
  },
  link: { addTargetToExternalLinks: true, defaultProtocol: "https://" },
  list: { properties: { styles: false, startIndex: true, reversed: true } },
  mediaEmbed: {
    previewsInData: true,
    // Only services whose player can really be embedded; see VIDEO_HOSTS in lib/blog/content.ts.
    removeProviders: ["dailymotion", "spotify", "instagram", "twitter", "googleMaps", "flickr", "facebook"],
  },
  table: { contentToolbar: ["tableColumn", "tableRow", "mergeTableCells", "|", "toggleTableCaption"] },
  placeholder: "Write or paste your article here…",
};

export default function RichEditor({
  initialData,
  licenseKey,
  onReady,
  onChange,
  onError,
}: {
  initialData: string;
  licenseKey: string;
  onReady: (editor: Editor) => void;
  onChange: (html: string) => void;
  onError: (message: string) => void;
}) {
  const counter = useRef<HTMLDivElement>(null);
  // Must keep its identity, or the React wrapper would rebuild the editor on every keystroke.
  const fullConfig = useMemo<EditorConfig>(
    () => ({ ...config, licenseKey, wordCount: { onUpdate: ({ words }) => {
      if (counter.current) counter.current.textContent = `${words} ${words === 1 ? "word" : "words"}`;
    } } }),
    [licenseKey],
  );

  return (
    <div className="rich-editor">
      <CKEditor
        editor={ClassicEditor}
        config={fullConfig}
        data={initialData}
        onReady={(editor) => {
          const view = editor.editing.view;
          view.change((writer) => writer.addClass("post-body", view.document.getRoot()!));
          // Upload problems appear in the form instead of a browser alert.
          editor.plugins.get(Notification).on("show:warning", (event, data: { message: string }) => {
            onError(data.message);
            event.stop();
          });
          onReady(editor);
        }}
        onChange={(_event, editor) => onChange(editor.getData())}
      />
      <div ref={counter} className="mt-2 text-right text-[13px] text-body/65" />
    </div>
  );
}
