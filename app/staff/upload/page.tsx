"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { Loader2, Upload } from "lucide-react";

interface FileItem {
  file: File;
  progress: number;
  uploading: boolean;
}

export default function UploadPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const router = useRouter();

  const addFile = (file: File) => {
    if (file.type !== "application/pdf")
      return alert("Hanya PDF yang didukung.");
    if (file.size > 10 * 1024 * 1024)
      return alert("Ukuran file maksimal 10 MB.");

    const item: FileItem = { file, progress: 0, uploading: true };
    setFiles((prev) => [...prev, item]);
    simulateUpload(item);
  };

  const simulateUpload = (fileItem: FileItem) => {
    const timer = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.file === fileItem.file
            ? {
                ...f,
                progress: f.progress >= 100 ? 100 : f.progress + 10,
                uploading: f.progress + 10 < 100,
              }
            : f
        )
      );
      if (fileItem.progress >= 100) clearInterval(timer);
    }, 300);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (files.length + acceptedFiles.length > 5) {
        alert("Maksimal hanya 5 file PDF.");
        return;
      }

      acceptedFiles.forEach((file) => addFile(file));
    },
    multiple: true,
    accept: { "application/pdf": [".pdf"] },
  });

  const allFinished =
    files.length > 0 && files.every((f) => f.progress === 100);

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-500">
        <span>Beranda</span> /{" "}
        <span className="text-gray-800 font-medium">Upload</span>
      </div>

      <div className="bg-white rounded-2xl p-8">
        <div className="text-center">
          <h1 className="text-xl font-bold">Upload Dokumen</h1>
          <p className="text-sm text-gray-500 mt-2">
            Tambahkan dokumen Anda di sini, dan Anda dapat mengunggah maksimal 5
            file
          </p>
        </div>

        <div
          {...getRootProps()}
          className={` mt-4 w-full rounded-lg border-2 border-dashed p-12 text-center cursor-pointer transition ${
            isDragActive
              ? "border-indigo-500 bg-indigo-50"
              : "border-gray-300 bg-white"
          }`}
        >
          <input {...getInputProps()} />
          <Upload size={60} className="inline-block text-blue-950" />
          <p className="text-gray-600 mt-2">
            Seret file ke sini atau klik untuk pilih
          </p>
          <p className="text-sm text-gray-400">PDF | Max 10 MB</p>
        </div>

        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            {files.map((f, i) => (
              <div
                key={i}
                className="border border-blue-950 rounded-lg p-3 bg-white shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{f.file.name}</span>
                  <span className="text-xs text-gray-500">
                    {(f.file.size / 1024).toFixed(1)} KB
                  </span>
                </div>
                <div className="mt-2 h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${f.progress}%` }}
                  />
                </div>

                <div className="mt-1 text-xs flex justify-between text-gray-600">
                  <span>
                    {f.uploading
                      ? "Mengunggah..."
                      : f.progress === 100
                      ? "Selesai"
                      : "Menunggu"}
                  </span>
                  <span className="flex items-center gap-1">
                    {f.uploading && (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    )}
                    {f.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {allFinished && (
          <button
            onClick={() => router.push("/staff/upload/draf")}
            className="mt-6 w-full rounded-lg bg-green-600 py-3 text-white font-medium hover:bg-green-700"
          >
            Simpan Semua
          </button>
        )}
      </div>
    </div>
  );
}
