import type { Metadata } from "next";
import { Sora } from "next/font/google";
import App from "next/app";
import AppShell from "../../components/staf/AppShell";

export const metadata: Metadata = {
  title: "Admin SignBaliola",
  description: "Admin SignBaliola Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="min-h-screen bg-gray-50">
        <AppShell>{children}</AppShell>
      </div>
    </div>
  );
}
