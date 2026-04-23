import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const SOCIAL_POSTS = [
  { id: 1, type: 'ig', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=400', handle: '@pepperfan99' },
  { id: 2, type: 'tiktok', image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?auto=format&fit=crop&q=80&w=400&h=400', handle: '@zerolover' },
  { id: 3, type: 'ig', image: 'https://images.unsplash.com/photo-1595991209266-5af5f3cb0d0e?auto=format&fit=crop&q=80&w=400&h=400', handle: '@cherryvibes' },
  { id: 4, type: 'tiktok', image: 'https://images.unsplash.com/photo-1596547609652-320d7dafcb04?auto=format&fit=crop&q=80&w=400&h=400', handle: '@creamydp' },
];

export default function SocialWall() {
  return (
    <section className="py-24 bg-dp-cream border-t border-dp-maroon/10">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="font-display text-4xl md:text-5xl uppercase text-dp-black mb-4">
          Spotted in the <span className="text-dp-red">Wild</span>
        </h2>
        <p className="font-sans text-gray-500 uppercase tracking-widest text-sm font-bold">
          #DrPepper
        </p>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {SOCIAL_POSTS.map((post, i) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square rounded-none border-4 border-dp-maroon shadow-[8px_8px_0px_0px_#111111] overflow-hidden cursor-pointer bg-black/5 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[12px_12px_0px_0px_#111111] transition-all"
            >
              <img 
                src={post.image} 
                alt={`Social post by ${post.handle}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white">
                <ExternalLink size={32} className="mb-2 opacity-80" />
                <span className="font-sans font-bold text-sm bg-dp-red px-3 py-1 rounded-none uppercase tracking-wider">
                  Shop Post
                </span>
                <span className="absolute bottom-4 left-4 font-sans text-xs opacity-70">
                  {post.handle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
