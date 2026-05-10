import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import IntroStage from './stages/IntroStage';
import EggStage from './stages/EggStage';
import LarvaStage from './stages/LarvaStage';
import CocoonStage from './stages/CocoonStage';
import MothStage from './stages/MothStage';

export default function App() {
  const [stage, setStage] = useState(-1); // -1 is Intro

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-green-100 to-green-300 flex flex-col items-center py-10 px-4 overflow-hidden relative font-sans">
      {/* Decorative environment background elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 blur-sm pointer-events-none">☁️</div>
      <div className="absolute top-20 right-20 text-5xl opacity-30 blur-sm pointer-events-none">☁️</div>
      <div className="absolute bottom-10 left-20 text-4xl opacity-40 pointer-events-none">🌿</div>
      <div className="absolute bottom-5 right-10 text-6xl opacity-50 pointer-events-none">🪴</div>

      <AnimatePresence mode="wait">
        {stage === -1 && <IntroStage onNext={() => setStage(0)} />}
        {stage === 0 && <EggStage onNext={() => setStage(1)} />}
        {stage === 1 && <LarvaStage onNext={() => setStage(2)} />}
        {stage === 2 && <CocoonStage onNext={() => setStage(3)} />}
        {stage === 3 && <MothStage onNext={() => setStage(-1)} />}
      </AnimatePresence>
    </div>
  );
}
