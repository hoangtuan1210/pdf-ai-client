"use client";

import { motion } from "framer-motion";
import { CheckCircle2, LayoutDashboard } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h4 className="text-gray-500 text-sm font-medium mb-2">Total Files</h4>
                <p className="text-3xl font-bold text-gray-900">142</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h4 className="text-gray-500 text-sm font-medium mb-2">Summaries</h4>
                <p className="text-3xl font-bold text-gray-900">89</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h4 className="text-gray-500 text-sm font-medium mb-2">Chat Sessions</h4>
                <p className="text-3xl font-bold text-gray-900">1,204</p>
              </div>
              <div className="bg-gray-900 p-6 rounded-2xl shadow-md text-white">
                <h4 className="text-gray-400 text-sm font-medium mb-2">Storage Used</h4>
                <p className="text-3xl font-bold text-white">2.4 GB</p>
              </div>
            </div>
          </motion.div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 text-gray-900 font-medium text-sm mb-6">
              <LayoutDashboard className="w-4 h-4" /> Comprehensive Dashboard
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Everything you need to stay organized
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Track your usage, view document history, and monitor your AI interactions all from one sleek dashboard. Our semantic search powered by Chroma helps you find any file or specific content instantly.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">Deep Semantic Search (Find content, not just file names)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">Complete Chat & Summary History</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-900" />
                <span className="text-gray-700">Detailed Usage Analytics</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
