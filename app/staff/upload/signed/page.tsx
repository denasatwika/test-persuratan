"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

interface SignaturePosition {
  page: number;
  x: number;
  y: number;
}

export default function SignedPdfPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [position, setPosition] = useState<SignaturePosition | null>(null);
  const [signer, setSigner] = useState("");
  const [file] = useState("/dokumen-contoh.pdf"); // Placeholder PDF

  // --- Data & State ---
  const moreFilesToProcess = true; // Placeholder logic
  const signers = ["Chief", "HRD", "Finance Manager"]; // Example signer roles

  // --- Handlers ---
  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  function handlePageClick(
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    pageNumber: number
  ) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setPosition({ page: pageNumber, x, y });
  }

  function handleNext() {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Final step logic
      if (!position || !signer) {
        alert("Harap tentukan posisi tanda tangan dan pilih penanda tangan.");
        return;
      }
      // Navigate based on whether there are more files
      if (moreFilesToProcess) {
        router.push("/staff/upload/draf");
      } else {
        router.push("/staff/upload");
      }
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep(step - 1);
    } else {
      // If on first step, go back to draft page
      router.push("/staff/upload/draf");
    }
  }

  // --- Render ---
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-500">
        <span>Beranda</span> / <span>Upload</span> /{" "}
        <span className="text-gray-800 font-medium">Signed</span>
      </div>

      <div className="bg-white rounded-2xl p-8">
        {/* Step 1: Document Info & Preview */}
        {step === 1 && (
          <div>
            <h1 className="text-xl font-bold">
              Langkah 1 dari 2: Pratinjau Dokumen
            </h1>
            <p className="text-gray-500 mt-1">
              Pastikan dokumen sudah benar sebelum melanjutkan ke penempatan
              tanda tangan.
            </p>
            <div className="grid grid-cols-3 gap-8 mt-6">
              <div className="col-span-2 border rounded-lg overflow-auto h-[calc(100vh-20rem)]">
                <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
                  {Array.from(new Array(numPages), (el, index) => (
                    <div
                      key={`page_${index + 1}`}
                      className="border-b last:border-b-0"
                    >
                      <Page pageNumber={index + 1} />
                    </div>
                  ))}
                </Document>
              </div>
              <div className="col-span-1">
                <div className="space-y-3">
                  <div>
                    <label className="font-medium text-sm">Nama File</label>
                    <p className="text-gray-700 p-3 bg-gray-50 rounded-lg border mt-1">
                      {file.split("/").pop()}
                    </p>
                  </div>
                  <div>
                    <label className="font-medium text-sm">
                      Jumlah Halaman
                    </label>
                    <p className="text-gray-700 p-3 bg-gray-50 rounded-lg border mt-1">
                      {numPages || "Memuat..."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Placement and Assignee */}
        {step === 2 && (
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2">
              <h1 className="text-xl font-bold">
                Langkah 2 dari 2: Letakkan Tanda Tangan
              </h1>
              <p className="text-gray-500 mt-1">
                Klik pada area dokumen untuk menempatkan kotak tanda tangan.
              </p>
              <div className="border rounded-lg overflow-auto h-[calc(100vh-20rem)] mt-4">
                <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
                  {Array.from(new Array(numPages), (el, index) => (
                    <div
                      key={`page_${index + 1}`}
                      onClick={(e) => handlePageClick(e, index + 1)}
                      className="relative cursor-crosshair border-b last:border-b-0"
                    >
                      <Page pageNumber={index + 1} />
                      {position && position.page === index + 1 && (
                        <div
                          className="absolute w-48 h-24 bg-blue-500 bg-opacity-30 border-2 border-blue-600"
                          style={{
                            left: `${position.x - 96}px`, // Center the box
                            top: `${position.y - 48}px`, // Center the box
                          }}
                          title={`TTD di sini`}
                        >
                          <div className="text-center text-blue-800 font-semibold p-1 text-sm">
                            Tanda Tangan di Sini
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </Document>
              </div>
            </div>
            <div className="col-span-1 self-start">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg">Posisi Tanda Tangan</h3>
                  {position ? (
                    <div className="text-gray-700 text-sm mt-1">
                      <p>Halaman: {position.page}</p>
                      <p>Koordinat X: {Math.round(position.x)}</p>
                      <p>Koordinat Y: {Math.round(position.y)}</p>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm mt-1">
                      Belum ditentukan.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="signer" className="font-bold text-lg">
                    Pilih Penanda Tangan
                  </label>
                  <select
                    id="signer"
                    value={signer}
                    onChange={(e) => setSigner(e.target.value)}
                    className="w-full p-3 mt-2 bg-gray-50 rounded-lg border"
                  >
                    <option value="" disabled>
                      Pilih salah satu...
                    </option>
                    {signers.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 pt-8 mt-4 border-t">
          <button
            onClick={handleBack}
            className="w-full rounded-lg bg-gray-200 py-3 text-gray-800 font-medium hover:bg-gray-300"
          >
            Kembali
          </button>
          <button
            onClick={handleNext}
            className="w-full rounded-lg bg-blue-950 py-3 text-white font-medium hover:bg-blue-800"
          >
            {step === 1 ? "Lanjutkan" : "Selesai & Lanjutkan"}
          </button>
        </div>
      </div>
    </div>
  );
}
