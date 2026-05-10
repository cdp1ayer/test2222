import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import KnowledgeCard from '../components/KnowledgeCard';
import StageHeader from '../components/StageHeader';
import { sound } from '../lib/sounds';

export default function LarvaStage({ onNext }: { onNext: () => void }) {
  const [feedCount, setFeedCount] = useState(0);
  const [isMolting, setIsMolting] = useState(false);
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [leaves, setLeaves] = useState<{ id: number, x: number }[]>([]);

  const targetFeeds = 6;

  const feed = () => {
     if (isMolting || feedCount >= targetFeeds) return;
     
     sound.playMunch();
     setLeaves(prev => [...prev, { id: Date.now(), x: Math.random() * 100 - 50 }]);
     setFeedCount(f => f + 1);

     if (feedCount === 2) { 
       setIsMolting(true);
       setTimeout(() => setIsMolting(false), 2500);
     }
  };

  useEffect(() => {
    if (feedCount >= targetFeeds) {
      sound.playSuccess();
      setTimeout(() => setShowKnowledge(true), 500);
    }
  }, [feedCount]);

  const sizeScale = 1 + (feedCount * 0.3);

  return (
    <motion.div
       initial={{ opacity: 0, x: 50 }}
       animate={{ opacity: 1, x: 0 }}
       exit={{ opacity: 0, x: -50 }}
       className="w-full max-w-2xl flex flex-col items-center"
    >
      <StageHeader step={1} title="第二站：超能吃的幼虫" />
      
      <p className="text-xl text-green-900 font-bold mb-6 text-center bg-white/60 px-6 py-4 rounded-3xl shadow-sm border border-green-200">
         {isMolting ? "嘘 ~ 宝宝旧衣服穿不下了，在睡觉脱皮呢 (一眠)..." : "快点击【喂桑叶】，让蚕宝宝快点长大吧！"}
      </p>

      <div className="h-64 flex items-center justify-center mb-12 relative w-full border-b-4 border-green-800/20">
        <AnimatePresence>
          {leaves.map((leaf) => (
            <motion.div
              key={leaf.id}
              initial={{ y: -100, x: leaf.x, opacity: 1, rotate: 0 }}
              animate={{ y: 0, opacity: 0, rotate: 180 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute text-5xl z-0"
            >
              🍃
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.div
          animate={{ 
            scale: isMolting ? 1.5 : sizeScale,
            opacity: isMolting ? 0.7 : 1, 
            rotate: isMolting ? [0, -5, 5, -5, 0] : 0,
            y: isMolting ? 0 : [0, -10, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 1.5 },
            y: { repeat: Infinity, duration: 1 } 
          }}
          className="text-8xl select-none z-10 origin-bottom"
        >
          🐛
        </motion.div>
        
        {isMolting && (
           <motion.div 
             className="absolute top-0 text-3xl font-black text-sky-500 drop-shadow-md z-20 bg-white/80 rounded-full px-4 py-2" 
             animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }} 
             transition={{ repeat: Infinity, duration: 1.5 }}
           >
             ZZZ...
           </motion.div>
        )}
      </div>

      {!showKnowledge && (
        <motion.button
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
           onClick={feed}
           disabled={isMolting}
           className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white text-3xl font-black py-5 px-12 rounded-full shadow-xl shadow-green-500/40 transition-all flex items-center gap-3 mb-8 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed border-4 border-white"
        >
          <span>🍃</span> 喂桑叶!
        </motion.button>
      )}

      {showKnowledge && (
        <KnowledgeCard
           title="大胃王的小秘密"
           facts={[
             { emoji: "🤤", text: "蚕宝宝几乎只吃桑叶，而且胃口大得惊人，是名副其实的挑食大王！", color: "bg-green-100" },
             { emoji: "👕", text: "它们每脱一次皮（一共4次），就会长大一大截，就像换新衣服！", color: "bg-blue-100" },
             { emoji: "🌧️", text: "安静时，你能听到它吃桑叶“沙沙沙”的声音，像下小雨一样！", color: "bg-indigo-100" }
           ]}
           onNext={onNext}
        />
      )}
    </motion.div>
  );
}
