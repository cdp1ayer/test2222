import { motion } from 'motion/react';
import { Play, Sparkles } from 'lucide-react';

export default function IntroStage({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
       initial={{ opacity: 0, scale: 0.9 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, y: -50 }}
       className="w-full max-w-2xl flex flex-col items-center justify-center text-center mt-20"
    >
      <div className="relative inline-block mb-12">
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
           className="absolute -inset-8 bg-gradient-to-r from-yellow-300 to-pink-300 rounded-full blur-xl opacity-50"
        />
        <div className="relative bg-white rounded-3xl p-10 shadow-2xl border-4 border-yellow-400">
           <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-6 tracking-tight leading-tight">
              蚕宝宝的<br/>奇妙之旅
           </h1>
           <div className="text-6xl flex justify-center gap-4 mb-6">
              <motion.span whileHover={{ scale: 1.2, rotate: 10 }}>🥚</motion.span> 
              <span className="text-gray-300">➡️</span> 
              <motion.span whileHover={{ scale: 1.2, rotate: -10 }}>🐛</motion.span> 
              <span className="text-gray-300">➡️</span> 
              <motion.span whileHover={{ scale: 1.2, rotate: 10 }}>🦋</motion.span>
           </div>
           <p className="text-gray-600 font-bold text-xl bg-orange-100 py-2 px-4 rounded-full text-orange-600 border border-orange-200">
              专为 5-9 岁小朋友设计的互动绘本
           </p>
        </div>
      </div>

      <motion.button
         whileHover={{ scale: 1.05 }}
         whileTap={{ scale: 0.95 }}
         onClick={onNext}
         className="relative overflow-hidden group bg-gradient-to-r from-orange-400 to-red-400 text-white text-3xl font-black py-6 px-12 rounded-full shadow-orange-500/50 shadow-2xl flex items-center gap-4 border-4 border-white"
      >
         <Sparkles className="w-8 h-8 group-hover:animate-spin" />
         <span>开始探索</span>
         <Play className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </motion.div>
  );
}
