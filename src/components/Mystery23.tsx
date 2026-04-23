import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Mystery23() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const yText = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

  return (
    <section ref={ref} className="relative py-32 bg-[#050505] text-[#f5f5f5] overflow-hidden flex items-center justify-center min-h-[80vh]">
      <motion.div 
        style={{ scale, opacity }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596803244618-8dbee441d70b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div style={{ y: yText }} className="max-w-3xl mx-auto">
          <h2 className="font-serif font-black text-[15vw] md:text-[8rem] leading-[0.8] uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-[#711F25] mb-8">
            The 23 <br/> Mystery.
          </h2>
          <p className="font-sans text-lg md:text-2xl font-light tracking-wide opacity-80 leading-relaxed mb-12">
            Is it cherry? Is it amaretto? Is it prune? <br className="hidden md:block"/>
            <i className="font-serif italic text-dp-red font-medium">We’re never telling.</i> <br/>
            But the exact blend of 23 flavors is what makes it a Pepper.
          </p>
          <div className="h-[1px] w-32 bg-white/30 mx-auto" />
        </motion.div>
      </div>
      
      {/* Scroll-triggered floating numerals for the "23" */}
      <FloatingNumeral num="2" x="-20vw" y="-10vh" progress={scrollYProgress} delay={0} />
      <FloatingNumeral num="3" x="20vw" y="10vh" progress={scrollYProgress} delay={0.2} />
      
      {/* Decorative Grid Lines */}
      <div className="absolute top-0 left-10 w-px h-full bg-[#F5F5DC]/10 pointer-events-none"></div>
      <div className="absolute top-0 right-10 w-px h-full bg-[#F5F5DC]/10 pointer-events-none"></div>
    </section>
  );
}

function FloatingNumeral({ num, x, y, progress, delay }: { num: string, x: string, y: string, progress: any, delay: number }) {
  const yMove = useTransform(progress, [0, 1], ["50%", "-50%"]);
  
  return (
    <motion.div
      style={{ y: yMove }}
      className="absolute top-1/2 left-1/2 font-serif text-[40vw] text-white/[0.03] select-none pointer-events-none"
      initial={{ x, y }}
    >
      {num}
    </motion.div>
  )
}
