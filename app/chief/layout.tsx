import Mobilenav from "@/components/chief/Mobilenav";

export default function ChiefLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-gray-50 min-h-screen">
            <main className="p-4 pb-20"> {/* Padding bottom to avoid overlap with navbar */}
                {children}
            </main>
            <Mobilenav />
        </div>
    );
}
