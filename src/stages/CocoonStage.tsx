import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import KnowledgeCard from '../components/KnowledgeCard';
import StageHeader from '../components/StageHeader';
import { sound } from '../lib/sounds';

export default function CocoonStage({ onNext }: { onNext: () => void }) {
  const [silkProgress, setSilkProgress] = useState(0);
  const [showKnowledge, setShowKnowledge] = useState(false);

  const targetProgress = 8;

  const spinSilk = () => {
     if (silkProgress >= targetProgress) return;
     sound.playNote(200 + silkProgress * 50, 0.05);
     setSilkProgress(s => s + 1);
  };

  useEffect(() => {
    if (silkProgress >= targetProgress) {
      sound.playSuccess();
      setTimeout(() => setShowKnowledge(true), 500);
    }
  }, [silkProgress]);

  // Silk drawing lines for animation
  const lines = Array.from({ length: 20 });

  return (
    <motion.div
       initial={{ opacity: 0, x: 50 }}
       animate={{ opacity: 1, x: 0 }}
       exit={{ opacity: 0, x: -50 }}
       className="w-full max-w-2xl flex flex-col items-center pb-10"
    >
      <StageHeader step={2} title="第三站：奇妙的结茧" />
      <p className="text-xl text-green-900 font-bold mb-6 text-center bg-white/60 px-6 py-4 rounded-3xl shadow-sm border border-green-200">
         大胖蚕宝宝吃饱啦，身体变透明了！疯狂点击按钮帮它吐丝结茧吧！
      </p>

      <div className="h-72 flex items-center justify-center mb-8 relative w-full">
        {/* The Big Caterpillar */}
        <div className="text-8xl select-none scale-[1.8] absolute">🐛</div>

        {/* The Silk Cocoon overlay */}
        <motion.div
           animate={{ 
             opacity: silkProgress / targetProgress,
             scale: 1 + (silkProgress * 0.05)
           }}
           className="z-10 absolute w-48 h-64 bg-white/95 rounded-[100px] border-[6px] border-gray-100 flex items-center justify-center shadow-2xl overflow-hidden shadow-white/50"
        >
           {/* Decorative silk threads */}
           <div className="absolute inset-0 flex flex-col justify-evenly opacity-40">
             {lines.map((_, i) => (
                <div key={i} className={`w-[150%] h-[3px] bg-gray-300 transform origin-center ${i % 2 === 0 ? 'rotate-12' : '-rotate-12'} translate-x-[-10%]`} />
             ))}
           </div>
        </motion.div>
      </div>

      {!showKnowledge && (
        <div className="flex flex-col items-center w-full max-w-xs">
          <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={spinSilk}
             className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-3xl font-black py-5 px-12 rounded-full shadow-xl shadow-blue-500/40 transition-all gap-3 mb-6 border-4 border-white flex justify-center items-center"
          >
            <span>🧵</span> 吐丝!
          </motion.button>
          
          {/* Progress Bar */}
          <div className="w-full h-8 bg-gray-200 rounded-full border-4 border-white overflow-hidden shadow-inner relative">
            <motion.div
               className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
               initial={{ width: 0 }}
               animate={{ width: `${(silkProgress / targetProgress) * 100}%` }}
               transition={{ type: "spring", bounce: 0 }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-700 mix-blend-overlay">
              {Math.round((silkProgress / targetProgress) * 100)}%
            </div>
          </div>
        </div>
      )}

      {showKnowledge && (
        <KnowledgeCard
           title="神奇的“透明变身”"
           facts={[
             { emoji: "✨", text: "结茧前，茧宝宝身体会变黄、变透明，这时候它叫“熟蚕”。", color: "bg-yellow-100" },
             { emoji: "📏", text: "它吐的一根丝长达 1000 多米，能绕操场跑好几圈呢！", color: "bg-blue-100" },
             { emoji: "💪", text: "蚕丝比同等粗细的钢丝还坚韧，是自然界最了不起的纤维！", color: "bg-gray-100" }
           ]}
           onNext={onNext}
        />
      )}
    </motion.div>
  );
}
