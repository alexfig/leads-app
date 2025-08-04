"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/contexts/AuthContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/admin/leads", label: "Leads" },
    { href: "/admin/settings", label: "Settings" },
  ];

  return (
    <div className="flex flex-col h-full w-64 border-r border-gray-200">
      <div className="p-6 mb-4">
        <h2 className="text-4xl font-bold">alma</h2>
      </div>

      <nav className="flex-1 px-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center py-2 rounded-lg transition-colors ${
              pathname === item.href
                ? "font-bold"
                : "font-normal hover:font-bold"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 ">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="text-xs text-gray-400 hover:text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
