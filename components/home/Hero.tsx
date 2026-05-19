"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-800 font-medium text-sm mb-8 border border-gray-200">
            <span className="flex h-2 w-2 rounded-full bg-gray-900"></span>
            Introducing PDF AI 2.0
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-8 text-gray-900">
            Chat with your <br className="hidden md:block" />
            Documents in Seconds
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            Transform how you interact with PDFs. Summarize, chat, generate mind maps, and create flashcards automatically using advanced Retrieval-Augmented Generation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-all shadow-md hover:shadow-lg active:scale-95">
              Start for free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#features" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-lg font-medium bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 transition-all">
              See how it works
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-200/50 p-2 md:p-4">
            <div className="aspect-[16/9] rounded-xl bg-gray-50 border border-gray-200 overflow-hidden relative flex flex-col">
              {/* Mockup Header */}
              <div className="h-12 border-b border-gray-200 flex items-center px-4 gap-4 bg-white">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="bg-gray-100 h-6 w-64 rounded-md mx-auto" />
              </div>
              {/* Mockup Body */}
              <div className="flex-1 flex p-4 gap-4 bg-white">
                <div className="w-1/4 h-full bg-gray-50 rounded-lg border border-gray-100 p-4 flex flex-col gap-3">
                  <div className="h-4 w-3/4 bg-gray-200 rounded" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded" />
                  <div className="h-4 w-5/6 bg-gray-200 rounded" />
                </div>
                <div className="flex-1 h-full bg-gray-50 rounded-lg border border-gray-100 p-4 flex flex-col gap-4">
                  <div className="flex gap-3 items-end">
                     <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center"><Brain className="w-4 h-4 text-white" /></div>
                     <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none text-sm w-2/3 shadow-sm">
                       <div className="h-3 w-full bg-gray-200 rounded mb-2" />
                       <div className="h-3 w-4/5 bg-gray-200 rounded" />
                     </div>
                  </div>
                  <div className="flex gap-3 items-end justify-end mt-4">
                     <div className="bg-gray-900 p-3 rounded-2xl rounded-br-none text-sm w-1/2 shadow-sm">
                       <div className="h-3 w-full bg-gray-700 rounded" />
                     </div>
                     <div className="w-8 h-8 rounded-full bg-gray-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
