import { motion } from 'motion/react';

interface Props {
  step: number;
  title: string;
}

export default function StageHeader({ step, title }: Props) {
  const steps = ['卵', '幼虫', '结茧', '成虫'];
  return (
    <div className="w-full max-w-md mx-auto mb-8 bg-white/70 backdrop-blur-sm rounded-3xl p-4 shadow-sm border-2 border-white">
       <h2 className="text-3xl font-black text-center text-green-700 tracking-wider mb-4 drop-shadow-sm">{title}</h2>
       <div className="flex justify-between items-center gap-3">
         {steps.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-full h-4 rounded-full transition-colors duration-500 shadow-inner ${i <= step ? 'bg-green-500' : 'bg-gray-200'}`} />
              <span className={`text-sm font-bold ${i <= step ? 'text-green-700' : 'text-gray-400'}`}>{s}</span>
            </div>
         ))}
       </div>
    </div>
  );
}
