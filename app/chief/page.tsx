"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  SlidersHorizontal,
  FileText,
  Clock,
  Eye,
  Pencil,
} from "lucide-react";

// --- MOCK DATA ---
const allDocuments = [
  {
    id: 1,
    title: "Surat Kontrak Karyawan",
    author: "Greatta Agatha",
    date: "2025-01-06",
    status: "Pending",
  },
  {
    id: 2,
    title: "Laporan Keuangan Q4",
    author: "Budi Santoso",
    date: "2025-01-05",
    status: "Tertandatangani",
  },
  {
    id: 3,
    title: "Pengajuan Pembelian Aset",
    author: "Citra Dewi",
    date: "2025-01-04",
    status: "Rejected",
  },
  {
    id: 4,
    title: "Dokumen Perjanjian Sewa",
    author: "Greatta Agatha",
    date: "2025-01-03",
    status: "Tertandatangani",
  },
  {
    id: 5,
    title: "Formulir Klaim Asuransi",
    author: "Ayu Lestari",
    date: "2025-01-02",
    status: "Pending",
  },
];

// --- SUB-COMPONENTS ---
const StatusBadge = ({ status }) => {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-800",
    Tertandatangani: "bg-green-100 text-green-800",
    Rejected: "bg-red-100 text-red-800",
  };
  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
};

const DocumentCard = ({ doc }) => (
  <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <FileText className="h-6 w-6 text-blue-800" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800">{doc.title}</h3>
          <p className="text-sm text-gray-500">Oleh: {doc.author}</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
            <Clock className="h-3 w-3" />
            <span>{doc.date}</span>
          </div>
        </div>
      </div>
      <StatusBadge status={doc.status} />
    </div>
    <div className="flex justify-end items-center mt-2 pt-2 border-t border-gray-100">
      <div className="flex gap-2">
        <button className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full">
          <Eye className="h-4 w-4" />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full">
          <Pencil className="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function ChiefHomePage() {
  const [activeFilter, setActiveFilter] = useState("menunggu");

  const filteredDocuments = allDocuments.filter((doc) => {
    if (activeFilter === "menunggu")
      return doc.status === "Pending" || doc.status === "Rejected";
    if (activeFilter === "ditandatangani")
      return doc.status === "Tertandatangani";
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari dokumen..."
            className="w-full bg-white border border-gray-200 rounded-full py-3 pl-11 pr-4 text-sm"
          />
        </div>
        <button className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-100">
          <Bell className="h-5 w-5 text-gray-600" />
        </button>
        <button className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-100">
          <SlidersHorizontal className="h-5 w-5 text-gray-600" />
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveFilter("menunggu")}
          className={`px-4 py-2 text-sm font-semibold rounded-full shadow-sm transition-colors w-full ${
            activeFilter === "menunggu"
              ? "text-white bg-blue-950"
              : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-100"
          }`}
        >
          Menunggu Aksi
        </button>
        <button
          onClick={() => setActiveFilter("ditandatangani")}
          className={`px-4 py-2 text-sm font-semibold rounded-full shadow-sm transition-colors w-full ${
            activeFilter === "ditandatangani"
              ? "text-white bg-blue-950"
              : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-100"
          }`}
        >
          Ditandatangani
        </button>
      </div>

      {/* Main Content */}
      <div className="space-y-3 pb-20">
        {filteredDocuments.map((doc) => (
          <DocumentCard key={doc.id} doc={doc} />
        ))}
      </div>
    </div>
  );
}
