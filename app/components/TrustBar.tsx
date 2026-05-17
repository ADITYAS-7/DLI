'use client';

import { motion } from 'framer-motion';

const companies = [
  'Stripe', 'Notion', 'Linear', 'Figma', 'Vercel', 'Databricks', 'Snowflake', 'dbt Labs'
];

export default function TrustBar() {
  return (
    <section className="py-16 border-y border-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-zinc-500 text-sm mb-10"
        >
          Trusted by modern data teams at
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-12">
          {companies.map((company, i) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-xl font-semibold text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              {company}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}