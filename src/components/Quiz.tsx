import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLAVORS } from '../lib/data';

const QUESTIONS = [
  {
    id: 1,
    text: "What's your go-to snacking mood?",
    options: ["Salty & Savory", "Sweet Tooth", "I'm on a diet", "Fruity & Fresh"]
  },
  {
    id: 2,
    text: "How do you take your coffee or tea?",
    options: ["Lots of cream & sugar", "Straight black", "Sugar substitute", "I don't drink it"]
  },
  {
    id: 3,
    text: "Pick a weekend activity.",
    options: ["Backyard BBQ", "Binge-watching", "Hitting the gym", "Picnic in the park"]
  }
];

export default function Quiz() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleAnswer = (answer: string) => {
    setAnswers([...answers, answer]);
    setStep(step + 1);
  };

  const reset = () => {
    setStep(-1);
    setAnswers([]);
  };

  const getResult = () => {
    // Mock logic based on answers length just for demo
    if (answers.includes("I'm on a diet") || answers.includes("Sugar substitute")) return FLAVORS[1]; // Zero Sugar
    if (answers.includes("Fruity & Fresh")) return FLAVORS[2]; // Cherry
    if (answers.includes("Lots of cream & sugar")) return FLAVORS[3]; // Cream Soda
    return FLAVORS[0]; // Original
  };

  return (
    <section className="py-24 bg-dp-maroon text-dp-cream">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <AnimatePresence mode="wait">
          {step === -1 && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12"
            >
              <h2 className="font-display text-6xl md:text-8xl uppercase mb-6 drop-shadow-lg">
                Find Your <br/> Flavor
              </h2>
              <p className="font-sans text-xl opacity-90 max-w-md mx-auto mb-10">
                Not sure which of the 23 flavors speaks to your soul? Take our 30-second quiz.
              </p>
              <button 
                onClick={() => setStep(0)}
                className="bg-dp-cream text-dp-maroon hover:bg-white font-sans font-bold uppercase tracking-widest px-10 py-5 rounded-none shadow-[8px_8px_0px_0px_#111111] hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                Start the Quiz
              </button>
            </motion.div>
          )}

          {step >= 0 && step < QUESTIONS.length && (
            <motion.div 
              key={`q-${step}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="py-12"
            >
              <div className="text-sm font-sans font-bold uppercase tracking-[0.2em] mb-8 opacity-60">
                Question {step + 1} of {QUESTIONS.length}
              </div>
              <h3 className="font-serif text-4xl md:text-5xl mb-12">
                {QUESTIONS[step].text}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {QUESTIONS[step].options.map(opt => (
                  <button 
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    className="p-6 border-2 border-dp-cream/20 hover:border-dp-cream rounded-none shadow-[4px_4px_0px_0px_transparent] hover:shadow-[4px_4px_0px_0px_#F5F5DC] hover:-translate-y-1 hover:-translate-x-1 font-sans text-lg font-medium transition-all bg-black/10 hover:bg-black/20"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === QUESTIONS.length && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 bg-[#F5F5DC] text-dp-black rounded-none border-4 border-dp-black p-8 md:p-16 shadow-[20px_20px_0px_0px_rgba(0,0,0,0.8)] relative overflow-hidden"
            >
              <div className="relative z-10">
                <h4 className="font-sans font-bold uppercase tracking-widest text-dp-red mb-4 text-sm">Your Perfect Match</h4>
                <h3 className="font-display text-6xl uppercase mb-6">{getResult().name}</h3>
                <p className="font-sans text-lg text-gray-700 mb-8 max-w-md mx-auto">{getResult().description}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-dp-maroon text-white font-sans font-bold uppercase tracking-widest px-8 py-4 rounded-none shadow-[4px_4px_0px_0px_#111111] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
                    Buy Now
                  </button>
                  <button onClick={reset} className="font-sans font-bold border-2 border-gray-400 uppercase tracking-widest px-8 py-4 rounded-none text-gray-500 hover:bg-gray-100 transition-colors">
                    Retake Quiz
                  </button>
                </div>
              </div>
              {/* Optional: Add result image bursting from side */}
              <div className="absolute -bottom-20 -right-20 opacity-20 pointer-events-none rotate-12 blur-[2px]">
                 <img src={getResult().image} alt="" className="w-96 rounded-full" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
