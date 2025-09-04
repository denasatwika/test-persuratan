"use client";

import Link from "next/link";
import { FileText, CheckCircle } from "lucide-react";

export default function UploadSuccessPage() {
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-500">
        <span>Beranda</span> / <span>Upload</span> /{" "}
        <span className="text-gray-800 font-medium">Draft</span>
      </div>

      <div className="bg-white rounded-2xl p-8 text-center">
        <CheckCircle size={80} className="inline-block text-green-500" />
        <h1 className="text-2xl font-bold mt-4">Upload Berhasil!</h1>
        <p className="text-gray-600 mt-2">
          Semua dokumen Anda telah berhasil diunggah.
        </p>
        <p className="text-gray-600">
          Silakan pilih dokumen untuk melanjutkan ke proses selanjutnya.
        </p>
      </div>

      <div className="mt-3 space-y-3">
        <div className="flex flex-col gap-3 rounded-xl border-2 border-violet-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 items-center">
            <FileText size={36} />
            <div>
              <h3 className="text-md font-medium text-gray-900">
                Dokumen Anda
              </h3>
              <p className="text-sm text-green-600">Siap untuk diproses</p>
            </div>
          </div>
          <Link href="/staff/upload/signed">
            <button className="flex items-center gap-1 rounded-xl border bg-blue-950 text-white px-20 py-3 text-sm hover:bg-blue-600 transition-colors">
              Pilih Dokumen
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
