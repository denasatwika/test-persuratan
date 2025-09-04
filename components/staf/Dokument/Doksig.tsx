'use client';

import { Eye, Printer, Clock } from 'lucide-react';

// Mock data for signed documents
const signedDocuments = [
    { id: 2, title: 'Laporan Pengeluaran Q4', author: 'Kak Budi', status: 'Signed', date: '2025-01-05' },
    { id: 3, title: 'Formulir Cuti Tahunan', author: 'Kak Citra', status: 'Signed', date: '2025-01-05' },
];

const StatusBadge = ({ status }) => {
    const baseClasses = "px-3 py-1 text-xs font-medium rounded-full";
    const styles = {
        Signed: "bg-blue-100 text-blue-800",
    };
    return <span className={`${baseClasses} ${styles[status]}`}>{status}</span>;
};

export default function Doksig() {
    return (
        <div className="space-y-4">
            {signedDocuments.map(doc => (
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