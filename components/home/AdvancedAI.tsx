"use client";

import { motion } from "framer-motion";
import { Brain, CheckCircle2, MessageSquare, Search, Sparkles } from "lucide-react";

export default function AdvancedAI() {
  const aiFeatures = [
    {
      title: "Chat with your Document",
      description: "Ask questions like 'What is the conclusion?' and our RAG-powered AI will find the answers.",
      icon: <MessageSquare className="w-5 h-5 text-gray-900" />,
    },
    {
      title: "Key Points & Highlights",
      description: "Automatically extract the most critical information and key takeaways into bulleted lists.",
      icon: <Sparkles className="w-5 h-5 text-gray-900" />,
    },
    {
      title: "Flashcards & Quizzes",
      description: "Turn any document into interactive study materials to test your knowledge instantly.",
      icon: <CheckCircle2 className="w-5 h-5 text-gray-900" />,
    },
    {
      title: "Mind Map Generation",
      description: "Visualize document structure and relationships with automatically generated mind maps.",
      icon: <Brain className="w-5 h-5 text-gray-900" />,
    },
  ];

  return (
    <section id="ai" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight text-gray-900">
              Next-Level <span className="text-gray-500">AI Understanding</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We don't just read your PDF. We understand it. Powered by advanced RAG technology, our AI breaks down complex documents into actionable insights, study materials, and visual maps.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {aiFeatures.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1 bg-gray-100 border border-gray-200 w-10 h-10 rounded-lg flex items-center justify-center shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/50 p-6 text-gray-900 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                <Search className="text-gray-900 w-5 h-5" />
                <span className="font-mono text-sm text-gray-500 font-medium">Semantic Search Active</span>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
                  <p className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-2">User Query:</p>
                  <p className="text-gray-900 font-medium">"What are the main conclusions from Chapter 2 regarding market trends?"</p>
                </div>
                <div className="bg-gray-900 text-white rounded-lg p-4 shadow-md">
                  <p className="font-medium text-gray-400 text-xs uppercase tracking-wider mb-2">AI Response:</p>
                  <ul className="list-disc pl-5 space-y-2 text-gray-200 text-sm">
                    <li>The market is shifting towards AI-driven SaaS models.</li>
                    <li>Retention rates increased by 45% when using interactive study tools.</li>
                    <li>Retrieval-Augmented Generation (RAG) reduces hallucination by 90%.</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
