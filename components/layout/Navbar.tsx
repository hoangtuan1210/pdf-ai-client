"use client";

import { Brain, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-gray-900">PDF AI</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Features</Link>
            <Link href="/#ai" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Advanced AI</Link>
            <Link href="/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Dashboard</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="text-sm font-medium bg-primary text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all shadow-sm">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-2 text-center flex flex-col gap-4">
            <Link href="/#features" className="block text-base font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
            <Link href="/#ai" className="block text-base font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Advanced AI</Link>
            <Link href="/dashboard" className="block text-base font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
            <hr className="border-gray-100" />
            <Link href="/login" className="block text-base font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
            <Link href="/register" className="block text-base font-medium text-primary" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
