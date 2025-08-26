'use client';

import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 to-purple-100">
      <motion.h1
        className="text-4xl font-bold text-purple-700 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Mandala Landing Page
      </motion.h1>
      <p className="text-gray-600 text-lg max-w-xl text-center">
        欢迎来到 Mandala 艺术空间。探索我们的课程、艺术作品与学习社区，感受艺术的能量。
      </p>
      <motion.a
        href="#contact"
        className="mt-8 px-6 py-3 bg-purple-600 text-white rounded-2xl shadow-lg hover:bg-purple-700"
        whileHover={{ scale: 1.05 }}
      >
        立即加入
      </motion.a>
    </div>
  );
}