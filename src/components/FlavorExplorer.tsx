import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FLAVORS } from '../lib/data';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Props {
  onPrefChange: (flavor: 'Original' | 'Zero Sugar') => void;
}

export default function FlavorExplorer({ onPrefChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xOffset = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section ref={containerRef} className="py-24 bg-dp-cream overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-sm font-sans font-bold uppercase tracking-[0.2em] text-dp-maroon mb-4">
            The Flavor Explorer
          </h2>
          <h3 className="font-serif text-5xl md:text-6xl uppercase tracking-tighter text-dp-black">
            Meet the <br /><span className="italic text-dp-red">Lineup.</span>
          </h3>
        </div>
        <div className="hidden md:flex gap-4">
          <button className="w-12 h-12 rounded-none border-2 border-dp-black flex items-center justify-center hover:bg-dp-black hover:text-dp-cream hover:translate-x-1 hover:translate-y-1 shadow-[4px_4px_0px_0px_#111111] transition-all">
            <ArrowLeft size={20} />
          </button>
          <button className="w-12 h-12 rounded-none border-2 border-dp-black flex items-center justify-center hover:bg-dp-black hover:text-dp-cream hover:translate-x-1 hover:translate-y-1 shadow-[4px_4px_0px_0px_#111111] transition-all">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <motion.div 
        style={{ x: xOffset }}
        className="flex gap-8 px-6 md:px-12 w-max pb-12 hide-scrollbar"
      >
        {FLAVORS.map((flavor, i) => (
          <motion.div 
            key={flavor.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative w-[300px] md:w-[400px] aspect-[3/4] rounded-none overflow-hidden cursor-pointer shadow-[10px_10px_0px_0px_#111111] border-2 border-dp-black"
            onClick={() => {
              if (flavor.name === 'Zero Sugar' || flavor.name === 'Original') {
                onPrefChange(flavor.name as 'Original' | 'Zero Sugar');
              }
            }}
          >
            {/* Background Color Block */}
            <div 
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundColor: flavor.color }}
            />
            {/* Image Overlay */}
            <img 
              src={flavor.image}
              alt={flavor.name}
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:opacity-80 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            
            {/* Content Content Info */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
              <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex gap-2 mb-4">
                  {flavor.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-[10px] font-sans font-bold uppercase tracking-wider text-white px-3 py-1 border-2 border-white/30 rounded-none backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="font-display text-4xl uppercase text-white mb-2">{flavor.name}</h4>
                <p className="text-white/80 font-sans text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {flavor.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
