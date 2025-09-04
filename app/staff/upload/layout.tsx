import type { Metadata } from "next";
import { Sora } from "next/font/google";

export const metadata: Metadata = {
  title: "Upload Documents",
  description: "Management System for Baliola Sign",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className={`min-h-screen`}>{children}</div>
    </div>
  );
}
