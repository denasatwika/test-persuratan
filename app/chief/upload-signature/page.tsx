import { UploadCloud } from 'lucide-react';

export default function UploadSignaturePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Upload Tanda Tangan</h1>
                <p className="text-gray-600 mt-1">Gambar tanda tangan Anda secara langsung atau unggah sebagai file PNG.</p>
            </div>

            {/* Draw Signature Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h2 className="font-semibold mb-3">Gambar Tanda Tangan</h2>
                <div className="w-full h-48 bg-gray-100 rounded-lg border-2 border-dashed flex items-center justify-center">
                    <p className="text-gray-500">Area Canvas untuk TTD</p>
                </div>
                <button className="mt-4 w-full rounded-lg bg-gray-200 py-3 text-gray-800 font-medium hover:bg-gray-300">
                    Simpan Tanda Tangan
                </button>
            </div>

            {/* Upload PNG Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h2 className="font-semibold mb-3">Unggah File PNG</h2>
                <div className="w-full rounded-lg border-2 border-dashed p-12 text-center cursor-pointer transition hover:border-indigo-500 hover:bg-indigo-50">
                    <UploadCloud size={48} className="inline-block text-gray-400" />
                    <p className="text-gray-600 mt-2">Seret file PNG ke sini atau klik untuk pilih</p>
                    <p className="text-sm text-gray-400">PNG | Latar belakang transparan direkomendasikan</p>
                </div>
            </div>
        </div>
    );
}
