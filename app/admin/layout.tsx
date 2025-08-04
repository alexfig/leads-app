"use client";

import { useState } from "react";
import { AuthProvider } from "@/app/contexts/AuthContext";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import Sidebar from "@/app/components/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <div className="flex h-screen bg-radial-[at_0%_0%] from-lime-100 to-white to-30%">
          <div className="hidden md:block">
            <Sidebar />
          </div>

          <div className="md:hidden">
            <MobileSidebar />
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 mt-12 md:p-8 md:mt-0">{children}</div>
          </div>
        </div>
      </ProtectedRoute>
    </AuthProvider>
  );
}

function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-gray-900 text-white rounded-md md:hidden"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed left-0 top-0 h-full w-64 pt-12 bg-white z-50">
            <Sidebar />
          </div>
        </div>
      )}
    </>
  );
}
