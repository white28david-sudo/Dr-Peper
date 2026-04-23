import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Rewards() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1 && email) {
      setStep(2);
    } else if (step === 2) {
      setStep(3); // Success
    }
  };

  return (
    <section className="py-32 bg-[#711F25] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#5a181d] rounded-l-full blur-3xl opacity-50 transform translate-x-1/3" />
      
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 text-dp-cream px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-widest mb-8 border border-white/20">
            <Sparkles size={14} /> Pepper Perks
          </div>
          <h2 className="font-display text-6xl md:text-8xl uppercase text-dp-cream mb-6 drop-shadow-md">
            Join the <br/> Inner Circle <br className="hidden md:block"/> of 23.
          </h2>
          <p className="font-sans text-xl text-dp-cream/80 max-w-md leading-relaxed font-light mb-12">
            Unlock exclusive merch, secret flavor drops, and stack up points with every sip. 
          </p>
        </div>

        <div className="bg-[#F5F5DC] rounded-[2rem] p-10 md:p-14 shadow-2xl relative shadow-black/20">
          {step === 3 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-2">You're In.</h3>
              <p className="font-sans text-gray-600">Check your email for your first 50 points.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              <div className="mb-8">
                <div className="flex gap-2 mb-6">
                  <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-dp-maroon' : 'bg-gray-200'}`} />
                  <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-dp-maroon' : 'bg-gray-200'}`} />
                </div>
                {step === 1 ? (
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <label className="block font-sans font-bold uppercase tracking-wider text-sm mb-4 text-dp-black">What's your email?</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-6 py-4 font-sans text-lg focus:outline-none focus:border-dp-maroon focus:ring-1 focus:ring-dp-maroon transition-all"
                      placeholder="drpepperfan@example.com"
                    />
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <label className="block font-sans font-bold uppercase tracking-wider text-sm mb-4 text-dp-black">What should we call you?</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-white border border-gray-300 rounded-xl px-6 py-4 font-sans text-lg focus:outline-none focus:border-dp-maroon focus:ring-1 focus:ring-dp-maroon transition-all"
                      placeholder="First Name"
                    />
                  </motion.div>
                )}
              </div>
              
              <button 
                type="submit"
                className="w-full justify-between bg-dp-red hover:bg-[#b71c1c] text-white font-sans font-bold uppercase tracking-widest py-5 px-8 rounded-xl transition-all flex items-center group"
              >
                {step === 1 ? 'Continue' : 'Join Now'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
