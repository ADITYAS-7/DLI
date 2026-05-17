'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

const nodes = [
  { id: 'dbt', label: 'dbt Models', x: 50, y: 80, color: '#f97316' },
  { id: 'warehouse', label: 'Warehouse', x: 200, y: 80, color: '#3b82f6' },
  { id: 'kpi', label: 'KPI', x: 350, y: 80, color: '#22c55e' },
  { id: 'dashboard', label: 'Dashboard', x: 500, y: 80, color: '#a855f7' },
  { id: 'ai', label: 'AI Analysis', x: 275, y: 180, color: '#6366f1' },
];

const edges = [
  { from: 'dbt', to: 'warehouse' },
  { from: 'warehouse',to: 'kpi' },
  { from: 'kpi',to: 'dashboard' },
  { from: 'dbt',to: 'ai' },
  { from: 'warehouse',to: 'ai' },
  { from: 'kpi',to: 'ai' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-zinc-400">Now supporting dbt v1.9 & Snowflake</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Understand Your Data
          <br />
          <span className="gradient-text">Before It Breaks</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
        >
          Turn fragmented dbt models, dashboards, SQL, and metadata into a living intelligence graph powered by AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="#"
            className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-200 transition-all"
          >
            Request Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#"
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg border border-zinc-700 text-white hover:bg-zinc-900 transition-all"
          >
            <Play className="w-5 h-5" />
            View Product Tour
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="glass rounded-2xl p-8 glow">
            <svg viewBox="0 0 600 250" className="w-full h-auto">
              <defs>
                <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {edges.map((edge, i) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                return (
                  <motion.line
                    key={i}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="url(#edgeGradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                  />
                );
              })}

              {nodes.map((node, i) => (
                <motion.g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="24"
                    fill={node.color}
                    fillOpacity="0.2"
                    stroke={node.color}
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    style={{ filter: 'url(#glow)' }}
                  />
                  <motion.text
                    x={node.x}
                    y={node.y + 45}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="12"
                    fontWeight="500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  >
                    {node.label}
                  </motion.text>
                  <motion.text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  >
                    {node.label.split(' ')[0]}
                  </motion.text>
                </motion.g>
              ))}

              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                <rect x="175" y="130" width="200" height="40" rx="8" fill="#1e293b" stroke="#334155" />
                <text x="275" y="155" textAnchor="middle" fill="#818cf8" fontSize="13" fontWeight="500">
                  AI Impact Analysis
                </text>
              </motion.g>
            </svg>
          </div>

          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full">
            <p className="text-sm text-zinc-400">
              <span className="text-white font-medium">Try:</span> "What breaks if I change customer_ltv?"
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}