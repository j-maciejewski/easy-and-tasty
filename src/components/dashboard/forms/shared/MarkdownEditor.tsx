"use client";

import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import CodeMirror, {
  EditorView,
  type ReactCodeMirrorRef,
} from "@uiw/react-codemirror";
import { Columns2, Eye, ImagePlus, Pencil, Upload } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";

import { MarkdownContent } from "@/components/app";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { useTheme } from "@/context";
import { cn } from "@/lib/utils";

import { MediaPickerDialog } from "../../media/MediaPickerDialog";
import { type UploadedImage, useUploadImage } from "./uploadImage";

export type MarkdownEditorMode = "write" | "preview" | "split";

interface MarkdownEditorProps
  extends Pick<
    React.HTMLAttributes<HTMLDivElement>,
    "id" | "aria-describedby" | "aria-invalid"
  > {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  height?: string;
  // Set when the parent can widen itself for side-by-side mode (e.g. a
  // dialog). Without it, side-by-side opens in a modal if there's no room.
  onModeChange?: (mode: MarkdownEditorMode) => void;
}

// Narrowest editor that still fits side-by-side panes.
const SPLIT_MIN_WIDTH = 840;
// Viewport width a parent needs to widen the editor to SPLIT_MIN_WIDTH.
const EXPANDED_MIN_VIEWPORT = 1200;

const toMarkdownImage = ({ name, url }: UploadedImage) =>
  `![${name.replace(/\.[^.]+$/, "")}](${url})`;

const getImageFiles = (data: { files: FileList | null } | null) =>
  Array.from(data?.files ?? []).filter((file) =>
    file.type.startsWith("image/"),
  );

// Inserts at `from`, or replaces the current selection, and puts the
// cursor after the image so further images land in order.
function insertImage(view: EditorView, image: UploadedImage, from?: number) {
  const range = view.state.selection.main;
  const insert = toMarkdownImage(image);
  // The text may have been shortened while the image was uploading.
  const start =
    from === undefined ? range.from : Math.min(from, view.state.doc.length);

  view.dispatch({
    changes: { from: start, to: from === undefined ? range.to : start, insert },
    selection: { anchor: start + insert.length },
  });
  view.focus();
}

// The extensions are shared by every editor, so each view registers the upload
// of the component it belongs to.
const uploadHandlers = new WeakMap<
  EditorView,
  (files: File[], from?: number) => void
>();

// Pasted or dropped images are uploaded and inserted as markdown. Handled
// here rather than via React so CodeMirror doesn't also insert the files.
const imageHandlers = EditorView.domEventHandlers({
  paste(evt, view) {
    const files = getImageFiles(evt.clipboardData);
    if (!files.length) return false;

    evt.preventDefault();
    uploadHandlers.get(view)?.(files);
    return true;
  },
  drop(evt, view) {
    const files = getImageFiles(evt.dataTransfer);
    if (!files.length) return false;

    evt.preventDefault();
    const position =
      view.posAtCoords({ x: evt.clientX, y: evt.clientY }) ?? undefined;
    uploadHandlers.get(view)?.(files, position);
    return true;
  },
});

const extensions = [
  markdown({ base: markdownLanguage }),
  EditorView.lineWrapping,
  imageHandlers,
];

const proseClassName =
  "prose prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-li:marker:text-primary max-w-none [&>div>:first-child]:mt-0";

// CodeMirror markdown editor with rendered preview and side-by-side modes.
// Images can be pasted, dropped, uploaded or picked from the media library.
export const MarkdownEditor = ({
  value,
  onChange,
  onBlur,
  height = "480px",
  onModeChange,
  ...props
}: MarkdownEditorProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<ReactCodeMirrorRef>(null);
  const modalEditorRef = useRef<ReactCodeMirrorRef>(null);
  const [mode, setMode] = useState<MarkdownEditorMode>("write");
  const [modalOpen, setModalOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const uploadInputId = useId();
  const uploadImage = useUploadImage();
  // Uploads outlive renders: they must see the current text, or null once unmounted.
  const latestRef = useRef<{
    value: string;
    onChange: (value: string) => void;
  } | null>(null);

  useEffect(() => {
    latestRef.current = { value, onChange };
    return () => {
      latestRef.current = null;
    };
  }, [value, onChange]);

  const handleModeChange = (next: MarkdownEditorMode) => {
    if (next === "split") {
      const width = rootRef.current?.offsetWidth ?? 0;
      const canExpand =
        !!onModeChange && window.innerWidth >= EXPANDED_MIN_VIEWPORT;

      if (width < SPLIT_MIN_WIDTH && !canExpand) {
        setModalOpen(true);
        return;
      }
    }

    setMode(next);
    onModeChange?.(next);
  };

  // Appends when the target view is gone, e.g. on the preview tab.
  const insertImages = (
    images: UploadedImage[],
    view = (modalEditorRef.current ?? editorRef.current)?.view,
    from?: number,
  ) => {
    if (!images.length) return;

    if (view?.dom.isConnected) {
      for (const image of images) insertImage(view, image, from);
      return;
    }

    const latest = latestRef.current;
    if (!latest) {
      toast.info(
        "The editor was closed before the upload finished. The image is in the media library.",
      );
      return;
    }

    const separator =
      latest.value && !latest.value.endsWith("\n") ? "\n\n" : "";
    latest.value += `${separator}${images.map(toMarkdownImage).join("\n")}`;
    latest.onChange(latest.value);
  };

  const uploadIntoView = async (
    view: EditorView,
    files: File[],
    from?: number,
  ) => {
    let position = from;

    for (const file of files) {
      const image = await uploadImage(file);
      if (!image) continue;

      insertImages([image], view, position);
      position = undefined;
    }
  };

  const handleUpload = async (evt: React.ChangeEvent<HTMLInputElement>) => {
    const files = getImageFiles(evt.target);
    evt.target.value = "";

    const images: UploadedImage[] = [];
    for (const file of files) {
      const image = await uploadImage(file);
      if (image) images.push(image);
    }

    insertImages(images);
  };

  const imageActions = (
    <div className="flex flex-wrap gap-2">
      <input
        id={uploadInputId}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleUpload}
      />
      <Button type="button" variant="outline" size="sm" asChild>
        <label htmlFor={uploadInputId} className="cursor-pointer">
          <Upload />
          Upload image
        </label>
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setLibraryOpen(true)}
      >
        <ImagePlus />
        Media library
      </Button>
    </div>
  );

  const renderEditor = (
    editorHeight: string,
    ref: React.RefObject<ReactCodeMirrorRef | null> = editorRef,
  ) => (
    <CodeMirror
      {...props}
      ref={ref}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onCreateEditor={(view) =>
        uploadHandlers.set(view, (files, from) => {
          void uploadIntoView(view, files, from);
        })
      }
      className="ring-offset-background focus-visible:ring-ring [&>div]:bg-input! min-h-0 min-w-0 overflow-hidden rounded-lg border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none [&_.cm-content]:p-3! [&_.cm-line]:px-0! [&>div]:outline-0!"
      height={editorHeight}
      extensions={extensions}
      theme={resolvedTheme}
      basicSetup={{
        lineNumbers: false,
        foldGutter: false,
        highlightActiveLine: false,
      }}
    />
  );

  const renderPreview = (previewHeight: string) => (
    <div
      className="bg-input min-h-0 min-w-0 overflow-auto rounded-lg border p-3"
      style={{ height: previewHeight }}
    >
      {value.trim() ? (
        <article
          className={cn(
            proseClassName,
            resolvedTheme === "dark" && "prose-invert",
          )}
        >
          <MarkdownContent>{value}</MarkdownContent>
        </article>
      ) : (
        <p className="text-muted-foreground text-sm">Nothing to preview</p>
      )}
    </div>
  );

  return (
    <div ref={rootRef} className="min-w-0">
      <Tabs
        value={mode}
        onValueChange={(next) => handleModeChange(next as MarkdownEditorMode)}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList>
            <TabsTrigger value="write" className="px-3">
              <Pencil />
              Write
            </TabsTrigger>
            <TabsTrigger value="preview" className="px-3">
              <Eye />
              Preview
            </TabsTrigger>
            <TabsTrigger value="split" className="px-3">
              <Columns2 />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Side by side
              </span>
            </TabsTrigger>
          </TabsList>
          {!modalOpen && imageActions}
        </div>

        <TabsContent value="write" className="min-w-0">
          {renderEditor(height)}
        </TabsContent>
        <TabsContent value="preview" className="min-w-0">
          {renderPreview(height)}
        </TabsContent>
        <TabsContent value="split" className="grid min-w-0 grid-cols-2 gap-4">
          {renderEditor(height)}
          {renderPreview(height)}
        </TabsContent>
      </Tabs>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="flex h-[calc(100dvh-2rem)] flex-col sm:max-w-[calc(100%-2rem)]"
          aria-describedby={undefined}
        >
          <div className="flex flex-wrap items-center gap-4 pr-8">
            <DialogTitle>Side by side</DialogTitle>
            {imageActions}
          </div>
          <div className="grid min-h-0 flex-1 grid-rows-2 gap-4 md:grid-cols-2 md:grid-rows-1">
            {renderEditor("100%", modalEditorRef)}
            {renderPreview("100%")}
          </div>
        </DialogContent>
      </Dialog>

      <MediaPickerDialog
        open={libraryOpen}
        onOpenChange={setLibraryOpen}
        onSelect={(url) => insertImages([{ name: "image", url }])}
      />
    </div>
  );
};
