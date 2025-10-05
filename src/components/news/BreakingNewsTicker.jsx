import React from "react";
import { motion } from "framer-motion";

export default function BreakingNewsTicker({ articles }) {
  const breakingNews = articles.filter(article => article.is_breaking);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="flex items-center gap-4">
        <div className="bg-red-700 px-3 py-1 text-sm font-bold whitespace-nowrap">
          బ్రేకింగ్ న్యూస్
        </div>
        <motion.div
          className="flex gap-8 text-sm"
          animate={{ x: [0, -100] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {breakingNews.map((article, index) => (
            <div key={article.id} className="whitespace-nowrap">
              {article.title}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
