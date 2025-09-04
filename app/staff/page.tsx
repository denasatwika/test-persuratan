import { ArrowUp, FileText, Plus } from "lucide-react";
import Link from "next/link";
import Dokwait from "@/components/staf/Dokument/Dokwait";
import Doksig from "@/components/staf/Dokument/Doksig";

// --- MOCK DATA ---
const stats = [
  {
    title: "Total Dokumen",
    value: 45,
    change: 10,
    color: "green",
    chart: [70, 20, 40, 30, 40, 90],
  },
  {
    title: "Ditolak",
    value: 10,
    change: 14,
    color: "red",
    chart: [50, 40, 30, 20, 40, 50],
  },
  {
    title: "Ditandatangani",
    value: 5,
    change: 30,
    color: "green",
    chart: [20, 30, 50, 60, 80, 75],
  },
  {
    title: "Diproses",
    value: 4,
    change: 30,
    color: "yellow",
    chart: [40, 50, 45, 60, 70, 60],
  },
];

// --- SUB-COMPONENTS ---
const StatCard = ({ title, value, change, color, chart }) => (
  <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex-1">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        <div
          className={`text-xs flex items-center mt-1 ${
            color === "green"
              ? "text-green-600"
              : color === "red"
              ? "text-red-600"
              : "text-yellow-600"
          }`}
        >
          <ArrowUp className={`h-4 w-4`} />
          <span>+{change}% sejak bulan lalu</span>
        </div>
      </div>
      <div className="h-12 flex items-end gap-1">
        {chart.map((bar, i) => (
          <div
            key={i}
            className={`w-2 rounded-full ${
              color === "green"
                ? "bg-green-200"
                : color === "red"
                ? "bg-red-200"
                : "bg-yellow-200"
            }`}
            style={{ height: `${bar}%` }}
          ></div>
        ))}
      </div>
    </div>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function StaffDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-blue-950 text-white rounded-2xl p-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <FileText className="w-16 h-16 opacity-20" />
          <div>
            <h1 className="text-3xl font-bold">Manajemen Dokumen</h1>
            <p className="text-blue-200 mt-1">
              Kelola dokumen internal Anda dan tinjau alur kerja.
            </p>
          </div>
        </div>
        <Link href="/staff/upload">
          <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors">
            <Plus className="h-5 w-5" />
            <span>Unggah Dokumen</span>
          </button>
        </Link>
      </div>

      {/* Stats Section */}
      <div className="flex flex-col md:flex-row gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Recent Documents */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Dokumen Terbaru
          </h2>
          <div className="mb-4">
            <Dokwait />
          </div>
          <Doksig />
        </div>
      </div>
    </div>
  );
}
