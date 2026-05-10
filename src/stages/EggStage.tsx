import { useState } from 'react';
import { motion } from 'motion/react';
import KnowledgeCard from '../components/KnowledgeCard';
import StageHeader from '../components/StageHeader';
import { sound } from '../lib/sounds';

export default function EggStage({ onNext }: { onNext: () => void }) {
  const [eggs, setEggs] = useState([false, false, false, false, false]);
  const allHatched = eggs.every(Boolean);

  const hatch = (index: number) => {
    if (eggs[index]) return;
    const newEggs = [...eggs];
    newEggs[index] = true;
    setEggs(newEggs);
    sound.playPop();
    
    if (newEggs.every(Boolean)) {
       sound.playSuccess();
    }
  };

  return (
    <motion.div
       initial={{ opacity: 0, x: 50 }}
       animate={{ opacity: 1, x: 0 }}
       exit={{ opacity: 0, x: -50 }}
       className="w-full max-w-2xl flex flex-col items-center"
    >
      <StageHeader step={0} title="第一站：卵宝宝" />
      
      <p className="text-xl text-green-900 font-bold mb-8 text-center bg-white/60 px-6 py-4 rounded-3xl shadow-sm border border-green-200 backdrop-blur-sm">
         点击黑色的蚕卵，用你的爱心温暖它们，帮它们孵化吧！
      </p>

      <div className="relative w-80 h-80 bg-green-500 rounded-tl-full rounded-br-full rounded-tr-[100px] rounded-bl-[20px] shadow-2xl flex items-center justify-center border-[6px] border-green-600 mb-8 transform -rotate-12">
         <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
            <div className="w-[120%] h-2 bg-green-800 rotate-45 transform origin-center"></div>
         </div>

         <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-6 p-12 rotate-12">
           {eggs.map((hatched, i) => (
              <motion.button
                 key={i}
                 whileHover={{ scale: hatched ? 1 : 1.3 }}
                 whileTap={{ scale: 0.9 }}
                 onClick={() => hatch(i)}
                 disabled={hatched}
                 className="relative text-5xl"
              >
                 {hatched ? (
                     <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }}>🐛</motion.div>
                 ) : (
                     <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }} className="w-6 h-6 bg-gray-800 rounded-full shadow-md" />
                 )}
                 
                 {hatched && (
                   <motion.div 
                     className="absolute -top-6 left-2 text-red-500 text-2xl" 
                     initial={{ y: 0, opacity: 1, scale: 0 }} 
                     animate={{ y: -40, opacity: 0, scale: 1.5 }}
                     transition={{ duration: 1 }}
                   >
                     ❤
                   </motion.div>
                 )}
              </motion.button>
           ))}
         </div>
      </div>

      {allHatched && (
        <KnowledgeCard
           title="蚁蚕的小秘密"
           facts={[
             { emoji: "🥚", text: "蚕卵非常小，比芝麻还小一点！", color: "bg-yellow-100" },
             { emoji: "🐜", text: "刚孵出的宝宝黑乎乎、有细毛，像小蚂蚁，所以叫“蚁蚕”。", color: "bg-gray-100" },
             { emoji: "✂️", text: "这时候它们很脆弱，桑叶要剪成细丝，它们才吃得动哦！", color: "bg-green-100" }
           ]}
           onNext={onNext}
        />
      )}
    </motion.div>
  );
}
