'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Clock, Users, Eye, GitBranch, Search } from 'lucide-react';

const problems = [
  {
    icon: AlertTriangle,
    title: 'Broken KPIs',
    description: 'Revenue numbers are wrong and you spend hours finding why.',
    color: '#ef4444'
  },
  {
    icon: GitBranch,
    title: 'Unknown Downstream Impacts',
    description: 'You modify a model and don\'t know what dashboards will break.',
    color: '#f97316'
  },
  {
    icon: Clock,
    title: 'Hours Debugging Incidents',
    description: 'Data quality issues take forever to trace back to the root cause.',
    color: '#eab308'
  },
  {
    icon: Users,
    title: 'Tribal Knowledge',
    description: 'Only one person knows how the data pipeline actually works.',
    color: '#22c55e'
  },
  {
    icon: Eye,
    title: 'No Lineage Visibility',
    description: 'You have no way to see the full picture of your data dependencies.',
    color: '#3b82f6'
  },
  {
    icon: Search,
    title: 'Can\'t Find Data Owners',
    description: 'When something breaks, you don\'t know who to call.',
    color: '#a855f7'
  }
];

export default function Problem() {
  return (
    <section className="py-32 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            &ldquo;We don&apos;t trust our dashboards.&rdquo;
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Every data team has felt this pain. The good news? It doesn&apos;t have to be this way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 hover:border-zinc-700 transition-colors group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${problem.color}20` }}
              >
                <problem.icon className="w-6 h-6" style={{ color: problem.color }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{problem.title}</h3>
              <p className="text-zinc-400">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}