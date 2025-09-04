import { Search, Calendar, FileText, Printer } from 'lucide-react';

// Mock data for document history
const historyData = [
    {
        id: 1,
        title: 'Surat Kontrak Karyawan - John Doe',
        author: 'Kak Tata',
        status: 'Signed',
        date: '2025-01-06',
    },
    {
        id: 2,
        title: 'Surat Peringatan (SP1) - Jane Smith',
        author: 'Kak Tata',
        status: 'Signed',
        date: '2025-01-04',
    },
    {
        id: 3,
        title: 'Surat Keterangan Kerja - Richard Roe',
        author: 'Kak Tata',
        status: 'Signed',
        date: '2025-01-02',
    },
];

const documentTypes = ['Surat PHK', 'Surat Kontrak', 'Surat Peringatan', 'Lainnya'];

export default function HistoryPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <div className="text-sm text-gray-500">
                    <span>Dashboard</span> / <span className="text-gray-800 font-medium">Riwayat</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mt-2">Riwayat Dokumen</h1>
            </div>

            {/* Search Form */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="col-span-1 md:col-span-2">
                        <label htmlFor="search-name" className="block text-sm font-medium text-gray-700">Nama Surat</label>
                        <input type="text" id="search-name" placeholder="Cari nama surat..." className="mt-1 block w-full p-3 bg-gray-50 rounded-lg border border-gray-300" />
                    </div>
                    <div>
                        <label htmlFor="start-date" className="block text-sm font-medium text-gray-700">Tanggal Awal</label>
                        <div className="relative mt-1">
                            <input type="date" id="start-date" className="block w-full p-3 bg-gray-50 rounded-lg border border-gray-300 pr-10" />
                            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="end-date" className="block text-sm font-medium text-gray-700">Tanggal Akhir</label>
                        <div className="relative mt-1">
                            <input type="date" id="end-date" className="block w-full p-3 bg-gray-50 rounded-lg border border-gray-300 pr-10" />
                            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    <div className="col-span-1 md:col-span-3">
                        <label htmlFor="doc-type" className="block text-sm font-medium text-gray-700">Jenis Surat</label>
                        <select id="doc-type" className="mt-1 block w-full p-3 bg-gray-50 rounded-lg border border-gray-300">
                            <option>Semua Jenis</option>
                            {documentTypes.map(type => <option key={type}>{type}</option>)}
                        </select>
                    </div>
                    <div>
                        <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-600 py-3 px-4 text-white font-semibold hover:bg-red-700 transition-colors">
                            <Search className="h-5 w-5" />
                            <span>Search</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* History List */}
            <div className="space-y-4">
                {historyData.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="bg-blue-100 p-3 rounded-lg">
                                <FileText className="h-6 w-6 text-blue-950" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                <p className="text-sm text-gray-500">Oleh: {item.author}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                            <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">{item.status}</span>
                            <span className="text-sm text-gray-500 hidden md:block">{item.date}</span>
                            <button className="flex items-center gap-2 text-sm text-blue-950 font-medium hover:text-blue-700">
                                <Printer className="h-5 w-5" />
                                <span>Cetak</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
