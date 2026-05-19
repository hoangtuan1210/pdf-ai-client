"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 border border-gray-200 rounded-[2.5rem] p-10 md:p-16 text-center shadow-sm relative overflow-hidden">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-gray-900 relative z-10">
            Ready to transform your reading experience?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of users who are already saving hours of reading time and retaining more knowledge.
          </p>
          <Link href="/register" className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-all shadow-md active:scale-95 relative z-10">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
