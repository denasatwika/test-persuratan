import { User, Mail, LogOut } from 'lucide-react';

export default function ChiefProfilePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Profil Anda</h1>
                <p className="text-gray-600 mt-1">Lihat dan kelola informasi akun Anda.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                        <User className="w-8 h-8 text-gray-500" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Chief Executive Officer</h2>
                        <p className="text-gray-500">chief.executive@baliola.com</p>
                    </div>
                </div>

                <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-gray-500" />
                        <span className="font-medium">Chief Executive Officer</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-gray-500" />
                        <span className="font-medium">chief.executive@baliola.com</span>
                    </div>
                </div>

                <div className="mt-8 border-t pt-6">
                     <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-100 py-3 text-red-700 font-medium hover:bg-red-200">
                        <LogOut className="w-5 h-5"/>
                        <span>Keluar</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
