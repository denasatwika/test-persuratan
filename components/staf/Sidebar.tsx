"use client";

import {
  LayoutDashboard,
  FileClock,
  LogOut,
  X,
  Signature,
  ChevronDown,
  FileCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

// Updated navigation structure with sub-menus
const NAV_ITEMS = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    sub: [
      { name: "Kehadiran", href: "/staff/kehadiran" },
      { name: "Dokumen", href: "/staff" }, // Assuming this is the active link
    ],
  },
  {
    name: "Riwayat",
    icon: FileClock,
    sub: [
      { name: "Kehadiran", href: "/staff/riwayat/kehadiran" },
      { name: "Dokumen", href: "/staff/history" },
    ],
  },
  {
    name: "Persetujuan",
    icon: FileCheck,
    href: "/staff/persetujuan",
  },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState("Dashboard"); // Default open menu

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/40 lg:hidden ${
          open ? "block" : "hidden"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="navigation"
        aria-label="Sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white p-4 transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:translate-x-0 lg:inset-auto lg:min-h-screen flex flex-col`}
      >
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="font-semibold">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Logo */}
        <div className="mb-8 flex justify-center items-center gap-3 px-3 py-3">
          <Image
            src="/logo.png"
            alt="MyBaliola Logo"
            width={200}
            height={200}
            className="content-center object-contain"
          />
          {/* <div className="text-xl font-bold">
                <span className='text-red-600'>My</span><span className='text-blue-950'>Baliola</span>
            </div> */}
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-grow">
          {NAV_ITEMS.map((item) => {
            const isMenuOpen = openMenu === item.name;

            if (item.sub) {
              return (
                <div key={item.name}>
                  <button
                    onClick={() => setOpenMenu(isMenuOpen ? "" : item.name)}
                    className="w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-blue-950 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-red-600 transition-transform ${
                        isMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isMenuOpen && (
                    <div className="mt-1 space-y-1 pl-6">
                      {item.sub.map((subItem) => {
                        const isActive = pathname === subItem.href;
                        return (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={onClose}
                            className={`block rounded-r-full p-2.5 pl-5 text-sm transition-colors ${
                              isActive
                                ? "bg-blue-950 text-white"
                                : "text-blue-950 hover:bg-gray-100"
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href!}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-950 text-white"
                    : "text-blue-950 hover:bg-gray-100"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="pt-6">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
