import { useState } from 'react';
import confetti from 'canvas-confetti';

export const MainCard: React.FC = () => {
  const [isExecuted, setIsExecuted] = useState(false);

  const handleExecute = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setIsExecuted(true);
    setTimeout(() => setIsExecuted(false), 4000);
  };

  return (
    <section className="bg-[#4A148C] rounded-3xl p-8 shadow-xl flex flex-col items-center justify-center mb-8 relative overflow-hidden">
      <div className="absolute top-[-40px] right-[-40px] w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-[-40px] left-[-40px] w-32 h-32 bg-[#FF5A00] opacity-20 rounded-full blur-2xl"></div>

      <p className="text-white/70 font-medium text-sm mb-2">Mi motor actual</p>

      <h2 className="text-4xl font-black text-white mb-6 tracking-tight flex items-center gap-2">
        100% Energía <span className="text-[32px] inline-block align-baseline">🔋</span>
      </h2>

      <button
        onClick={handleExecute}
        className="bg-[#FF5A00] hover:bg-[#e65200] active:scale-95 transition-all w-full max-w-[200px] py-3 px-6 rounded-full text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
      >
        <span>{isExecuted ? '¡Listo para crear experiencias Recontra WOW!' : 'Ejecutar ideas'}</span>
        <span className="text-lg">{isExecuted ? '✅' : '🚀'}</span>
      </button>
    </section>
  );
};
