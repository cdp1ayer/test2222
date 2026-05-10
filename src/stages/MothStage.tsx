import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import KnowledgeCard from '../components/KnowledgeCard';
import StageHeader from '../components/StageHeader';
import { sound } from '../lib/sounds';

export default function MothStage({ onNext }: { onNext: () => void }) {
  const [crackCount, setCrackCount] = useState(0);
  const [showKnowledge, setShowKnowledge] = useState(false);

  const targetCracks = 6;

  const crack = () => {
     if (crackCount >= targetCracks) return;
     sound.playPop();
     setCrackCount(s => s + 1);
  };

  useEffect(() => {
    if (crackCount >= targetCracks) {
      sound.playSuccess();
      setTimeout(() => setShowKnowledge(true), 1500);
    }
  }, [crackCount]);

  return (
    <motion.div
       initial={{ opacity: 0, x: 50 }}
       animate={{ opacity: 1, x: 0 }}
       exit={{ opacity: 0, x: -50 }}
       className="w-full max-w-2xl flex flex-col items-center pb-20"
    >
      <StageHeader step={3} title="第四站：羽化成蛾" />
      <p className="text-xl text-green-900 font-bold mb-6 text-center bg-white/60 px-6 py-4 rounded-3xl shadow-sm border border-green-200">
         过了十几天，里面的蚕蛹羽化成新生命啦！点击蚕茧几下，帮它早点破茧而出吧！
      </p>

      <div className="h-72 flex items-center justify-center mb-8 relative w-full">
        {crackCount < targetCracks ? (
          <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95, rotate: [-5, 5, -5, 0] }}
             onClick={crack}
             className="w-48 h-64 bg-white rounded-[100px] border-[6px] border-gray-100 shadow-2xl relative cursor-pointer group flex items-center justify-center"
          >
             <span className="text-gray-400 font-bold opacity-50 text-xl group-hover:scale-110 transition-transform">点我破壳</span>
             {crackCount > 0 && <div className="absolute top-[20%] left-[20%] w-12 h-[4px] bg-gray-800 rotate-45 rounded-full" />}
             {crackCount > 1 && <div className="absolute top-[28%] left-[30%] w-8 h-[4px] bg-gray-800 -rotate-12 rounded-full" />}
             {crackCount > 2 && <div className="absolute top-[50%] right-[10%] w-16 h-[4px] bg-gray-800 -rotate-[30deg] rounded-full" />}
             {crackCount > 3 && <div className="absolute top-[60%] right-[25%] w-12 h-[3px] bg-gray-800 rotate-[15deg] rounded-full" />}
             {crackCount > 4 && <div className="absolute bottom-[20%] left-[30%] w-[80%] h-[6px] bg-gray-900 rotate-[5deg] rounded-full" />}
          </motion.button>
        ) : (
          <motion.div
             initial={{ scale: 0.2, opacity: 0, y: 50 }}
             animate={{ scale: 2.5, opacity: 1, y: 0 }}
             transition={{ type: "spring", bounce: 0.4, duration: 1 }}
             className="relative z-20"
          >
            <motion.div
               animate={{ y: [0, -15, 0] }}
               transition={{ y: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
               className="text-[120px] select-none leading-none filter drop-shadow-2xl"
               style={{ filter: "grayscale(1) sepia(0.1) brightness(1.6) contrast(1.1) drop-shadow(0px 10px 10px rgba(0,0,0,0.2))" }}
            >
              🦋
            </motion.div>
          </motion.div>
        )}
      </div>

      {showKnowledge && (
        <KnowledgeCard
           title="破茧而出的勇士"
           facts={[
             { emoji: "🚫", text: "蚕蛾虽然有翅膀，但不会飞，也不用吃任何东西哦！", color: "bg-red-100" },
             { emoji: "🥚", text: "每只蚕蛾能产下几百颗卵，这些小卵预示着新生命的开始。", color: "bg-yellow-100" },
             { emoji: "🧵", text: "蚕的一生虽然只有 50 天，但它奉献了珍贵的丝绸，非常伟大！", color: "bg-purple-100" }
           ]}
           onNext={onNext}
           nextLabel="↻ 了解完了！回起点看看这些卵吧"
        />
      )}
    </motion.div>
  );
}
