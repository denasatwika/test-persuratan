'use client';

import { Pencil, Send, Eye, Printer, Clock } from 'lucide-react';

// Mock data for waiting documents
const waitingDocuments = [
    { id: 1, title: 'Surat Kontrak Karyawan', author: 'Kak Tata', status: 'Menunggu', date: '2025-01-06' },
    { id: 4, title: 'Pengajuan Cuti Darurat', author: 'Kak Budi', status: 'Menunggu', date: '2025-01-07' },
];

const StatusBadge = ({ status }) => {
    const baseClasses = "px-3 py-1 text-xs font-medium rounded-full";
    const styles = {
        Menunggu: "bg-yellow-100 text-yellow-800",
    };
    return <span className={`${baseClasses} ${styles[status]}`}>{status}</span>;
};

export default function Dokwait() {
    return (
        <div className="space-y-4">
            {waitingDocuments.map(doc => (
                <div key={doc.id} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-gray-800">{doc.title}</h3>
                            <p className="text-sm text-gray-500 mt-1">Oleh: {doc.author}</p>
                        </div>
                        <StatusBadge status={doc.status} />
                    </div>
                    <div className="flex justify-between items-end mt-4">
                        <div className="flex gap-2">
                            <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium p-2 rounded-lg hover:bg-gray-100"><Pencil className="h-4 w-4"/>Ubah</button>
                            <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium p-2 rounded-lg hover:bg-gray-100"><Send className="h-4 w-4"/>Terkirim</button>
                            <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium p-2 rounded-lg hover:bg-gray-100"><Eye className="h-4 w-4"/>Lihat</button>
                            <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium p-2 rounded-lg hover:bg-gray-100"><Printer className="h-4 w-4"/>Cetak</button>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Clock className="h-3 w-3" />
                            <span>{doc.date}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}