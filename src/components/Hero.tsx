import { motion } from 'motion/react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeroProps {
  preferredFlavor: 'Original' | 'Zero Sugar';
}

export default function Hero({ preferredFlavor }: HeroProps) {
  const isZero = preferredFlavor === 'Zero Sugar';
  
  return (
    <div className={cn(
      "relative min-h-[90vh] flex items-center justify-center overflow-hidden transition-colors duration-700",
      isZero ? "bg-[#0a0a0a]" : "bg-dp-maroon"
    )}>
      {/* Background Abstract/Video Placeholder */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none">
        <motion.div 
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear', repeatType: 'mirror' }}
          className="absolute inset-[-50%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-black/80 blur-2xl"
        />
        {/* Simulating condensation / particles */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-screen" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Copy Col */}
        <div className="text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "font-serif text-6xl md:text-8xl leading-[0.85] tracking-tight uppercase mb-6",
              isZero ? "text-white" : "text-dp-cream"
            )}
          >
            Always One <br/>
            <span className={cn("italic font-medium", isZero ? "text-gray-400" : "text-[#E6B8B8]")}>Of A Kind.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={cn(
              "text-lg md:text-xl max-w-md font-sans mb-10",
              isZero ? "text-gray-300" : "text-dp-cream/90"
            )}
          >
            It’s not a cola. It’s a Pepper. {isZero ? 'Zero sugar, infinite edge.' : 'The unmistakable 23-flavor experience.'}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <button className="bg-dp-red hover:translate-x-1 hover:translate-y-1 text-white font-sans font-semibold uppercase tracking-wider text-sm py-4 px-8 rounded-none shadow-[4px_4px_0px_0px_#F5F5DC] transition-all flex items-center gap-2 group">
              Find a Cold One
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Image Col */}
        <div className="relative flex justify-center lg:justify-end min-h-[500px]">
           <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
            className="relative z-10 w-full max-w-[400px] aspect-[3/4] rounded-none overflow-hidden shadow-[20px_20px_0px_0px_rgba(0,0,0,0.5)] border-4 border-dp-cream"
           >
             <img 
               src={isZero 
                 ? "https://images.unsplash.com/photo-1596803244618-8dbee441d70b?auto=format&fit=crop&q=80&w=800&sat=-100" // Placeholder mapping for zero
                 : "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800"} 
               alt={`${isZero ? 'Zero Sugar' : 'Original'} Dr Pepper`}
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
           </motion.div>
           
           {/* Floating elements behind */}
           <motion.div 
            animate={{ y: [0, -20, 0], rotate: [10, 15, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 right-0 lg:-right-10 w-48 h-48 bg-dp-red/20 blur-3xl rounded-full"
           />
        </div>
      </div>
    </div>
  )
}
