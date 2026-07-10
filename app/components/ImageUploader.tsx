"use client";

import { useRef, useState } from "react";

interface Props {
  value: string[];
  onChange: (images: string[]) => void;
}

export default function ImageUploader({
  value,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);

  async function uploadFiles(files: FileList) {
    setUploading(true);

    const uploaded: string[] = [...value];

    for (const file of Array.from(files)) {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("upload_preset", "buy-and-fun");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dep8d183h/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      uploaded.push(data.secure_url);
    }

    onChange(uploaded);

    setUploading(false);
  }

  function removeImage(index: number) {
    const updated = value.filter((_, i) => i !== index);

    onChange(updated);
  }

  return (
    <div>

      <input
        ref={inputRef}
        hidden
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => {
          if (e.target.files) {
            uploadFiles(e.target.files);
          }
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full bg-blue-600 text-white rounded-xl py-4"
      >
        {uploading ? "Uploading..." : "Choose Images"}
      </button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

        {value.map((img, index) => (

          <div
            key={index}
            className="relative"
          >

            <img
              src={img}
              className="rounded-xl h-40 w-full object-cover border"
            />

            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-2 right-2 bg-red-600 text-white h-7 w-7 rounded-full"
            >
              ×
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}