'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Search,
  GitBranch,
  Shield,
  TrendingUp,
  MessageSquare,
  Zap,
  Database
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Instant Data Discovery',
    description: 'Find any dataset, table, or metric in seconds with AI-powered search.',
    benefit: 'No more asking around in Slack.'
  },
  {
    icon: GitBranch,
    title: 'Full Lineage at a Glance',
    description: 'See exactly how data flows from sources to dashboards in one view.',
    benefit: 'Spot downstream impacts before they happen.'
  },
  {
    icon: Shield,
    title: 'Automatic Ownership',
    description: 'Ownership is assigned based on who actually writes and maintains the code.',
    benefit: 'Always know who to contact when something breaks.'
  },
  {
    icon: TrendingUp,
    title: 'Quality Gates',
    description: 'Define checks and alerts for data quality issues before they reach production.',
    benefit: 'Fix problems when they happen, not weeks later.'
  },
  {
    icon: MessageSquare,
    title: 'Built-in Collaboration',
    description: 'Discuss data directly in the platform with comments and annotations.',
    benefit: 'Context lives with the data, not in random Slack threads.'
  },
  {
    icon: Zap,
    title: 'Active Metadata',
    description: 'Metadata updates automatically as your data infrastructure changes.',
    benefit: 'No manual documentation required.'
  }
];

export default function Solution() {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-6">
            <CheckCircle2 className="w-4 h-4" />
            The DataHub Platform
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            One platform. Complete data intelligence.
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            DataHub gives your team the visibility, trust, and collaboration tools they need to move faster with confidence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl p-8 h-full hover:border-emerald-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-400 mb-5">{feature.description}</p>
                <div className="pt-5 border-t border-zinc-800">
                  <p className="text-sm text-emerald-400 font-medium">
                    → {feature.benefit}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 text-zinc-400">
            <Database className="w-5 h-5" />
            <span>Works with Snowflake, BigQuery, Redshift, Databricks, SQL, and more</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}