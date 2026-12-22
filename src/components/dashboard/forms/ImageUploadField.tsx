"use client";

import { ImagePlus, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui";

import { MediaPickerDialog } from "../media/MediaPickerDialog";
import { ImageUploadPreview } from "./ImageUploadPreview";
import { useUploadImage } from "./shared/uploadImage";

const allowedTypes = ["image/png", "image/jpeg"];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

interface ImageUploadFieldProps {
  value?: string;
  onChange: (value: string) => void;
  alt: string;
  inputId: string;
}

export function ImageUploadField({
  value,
  onChange,
  alt,
  inputId,
}: ImageUploadFieldProps) {
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const [isUploading, setUploading] = useState(false);
  const uploadImage = useUploadImage();
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(evt: React.ChangeEvent<HTMLInputElement>) {
    const file = evt.target.files?.[0];
    // Clear the input so re-picking the same file after a failure fires onChange.
    evt.target.value = "";

    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PNG and JPEG images can be uploaded");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      toast.error("File is larger than 10 MB");
      return;
    }

    setUploading(true);
    const image = await uploadImage(file);
    if (image) onChange(image.url);
    setUploading(false);
  }

  return (
    <>
      <ImageUploadPreview value={value} alt={alt} inputId={inputId} />
      {/* Not <Input>: its w-full/h-9 override sr-only and leave an invisible full-width box that widens the page */}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/png, image/jpeg"
        className="sr-only"
        tabIndex={-1}
        disabled={isUploading}
        onChange={handleUpload}
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
        >
          <Upload />
          Upload
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUploading}
          onClick={() => setLibraryOpen(true)}
        >
          <ImagePlus />
          Choose from library
        </Button>
      </div>
      <MediaPickerDialog
        open={isLibraryOpen}
        onOpenChange={setLibraryOpen}
        onSelect={onChange}
      />
    </>
  );
}
