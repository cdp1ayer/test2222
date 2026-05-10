import { Info, ArrowRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { sound } from '../lib/sounds';

interface Fact {
  emoji: string;
  text: string;
  color: string;
}

interface Props {
  title: string;
  facts: Fact[];
  onNext: () => void;
  nextLabel?: string;
}

export default function KnowledgeCard({ title, facts, onNext, nextLabel = "真好玩！去下一关" }: Props) {
  const [currentFact, setCurrentFact] = useState(0);
  const isLastFact = currentFact === facts.length - 1;

  const handleNext = () => {
    sound.playPop();
    if (isLastFact) {
      onNext();
    } else {
      setCurrentFact(prev => prev + 1);
    }
  };

  return (
    <motion.div
       initial={{ y: 50, opacity: 0, scale: 0.8 }}
       animate={{ y: 0, opacity: 1, scale: 1 }}
       transition={{ type: "spring", bounce: 0.5 }}
       className="bg-white/98 backdrop-blur-md rounded-[40px] shadow-2xl border-4 border-yellow-300 p-8 w-full max-w-md relative z-30 overflow-hidden"
    >
      {/* Decorative background shape */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-10 ${facts[currentFact].color}`} />
      
      <div className="absolute -top-4 -left-4 bg-yellow-400 text-yellow-900 p-3 rounded-2xl shadow-lg flex items-center justify-center rotate-[-10deg]">
        <Zap size={28} strokeWidth={3} />
      </div>
      
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-2xl text-yellow-800 tracking-tight">{title}</h3>
        <div className="flex gap-1">
          {facts.map((_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i === currentFact ? 'w-6 bg-blue-500' : 'w-2 bg-gray-200'}`} />
          ))}
        </div>
      </div>

      <div className="min-h-[220px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
             key={currentFact}
             initial={{ x: 50, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             exit={{ x: -50, opacity: 0 }}
             className="flex flex-col items-center text-center"
          >
             <div className={`text-7xl mb-6 p-6 rounded-3xl ${facts[currentFact].color} bg-opacity-20`}>
                {facts[currentFact].emoji}
             </div>
             <p className="text-gray-800 text-xl leading-relaxed font-bold">
                {facts[currentFact].text}
             </p>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <motion.button
         whileHover={{ scale: 1.05 }}
         whileTap={{ scale: 0.95 }}
         onClick={handleNext}
         className={`w-full mt-8 bg-gradient-to-r flex items-center justify-center gap-3 py-5 rounded-3xl text-white text-xl font-black shadow-xl transition-all ${
           isLastFact ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-indigo-600'
         }`}
      >
         {isLastFact ? nextLabel : "还有一个秘密..."}
         <ArrowRight size={24} />
      </motion.button>
      
      {!isLastFact && (
        <p className="text-center text-gray-400 text-sm mt-4 font-medium italic">点击按钮查看更多知识</p>
      )}
    </motion.div>
  );
}
