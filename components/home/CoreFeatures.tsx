"use client";

import { motion } from "framer-motion";
import { BookOpen, FileText, Zap } from "lucide-react";

export default function CoreFeatures() {
  const coreFeatures = [
    {
      title: "Document Management",
      description: "Securely upload, organize, and manage your PDFs in one centralized workspace.",
      icon: <FileText className="w-6 h-6 text-gray-900" />,
    },
    {
      title: "Smart Summaries",
      description: "Get instant summaries of any document. Choose between short, medium, or detailed lengths.",
      icon: <Zap className="w-6 h-6 text-gray-900" />,
    },
    {
      title: "Reading Interface",
      description: "A clean, distraction-free reader with side-by-side summaries and easy copy capabilities.",
      icon: <BookOpen className="w-6 h-6 text-gray-900" />,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-gray-900">Core Capabilities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Everything you need to manage and digest your documents efficiently.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {coreFeatures.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group"
            >
              <div className="bg-gray-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
