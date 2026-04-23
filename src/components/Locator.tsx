import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Crosshair } from 'lucide-react';

const MOCK_STORES = [
  { name: 'Target', address: '123 Main St, Anytown', distance: '0.8 mi', stock: 'In Stock' },
  { name: '7-Eleven', address: '456 Oak Rd, Anytown', distance: '1.2 mi', stock: 'Low Stock' },
  { name: 'Walmart Supercenter', address: '789 Highway 1, Anytown', distance: '3.5 mi', stock: 'In Stock' },
];

export default function Locator() {
  const [isLocating, setIsLocating] = useState(false);
  const [stores, setStores] = useState<typeof MOCK_STORES | null>(null);

  const handleLocate = () => {
    setIsLocating(true);
    // Simulate API call
    setTimeout(() => {
      setIsLocating(false);
      setStores(MOCK_STORES);
    }, 1500);
  };

  return (
    <section className="bg-dp-black text-white relative py-24 overflow-hidden">
      {/* Background topography map effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-radial-gradient(circle at 0 0, transparent 0, #ffffff 1px, transparent 1px, transparent 40px)' }} />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <MapPin size={48} className="mx-auto text-dp-red mb-6" />
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-4">Find A Cold One</h2>
          <p className="font-sans text-xl text-gray-400 font-light max-w-lg mx-auto">
            Locate the nearest retailer stocking your favorite Dr Pepper in real-time.
          </p>
        </div>

        <div className="bg-dp-black/50 backdrop-blur-xl border-4 border-dp-red rounded-none p-8 md:p-12 shadow-[20px_20px_0px_0px_rgba(227,24,55,0.2)]">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input 
              type="text" 
              placeholder="Enter Zip Code or City" 
              className="flex-1 bg-black/50 border-2 border-white/20 rounded-none px-6 py-4 font-sans text-white placeholder-gray-500 focus:outline-none focus:border-dp-red transition-colors"
            />
            <button 
              onClick={handleLocate}
              className="bg-dp-red hover:translate-x-1 hover:translate-y-1 text-white font-sans font-bold uppercase tracking-wider px-8 py-4 rounded-none shadow-[4px_4px_0px_0px_#F5F5DC] transition-all flex items-center justify-center gap-2 min-w-[200px]"
            >
              {isLocating ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                  <Crosshair size={20} />
                </motion.div>
              ) : (
                <>
                  <Navigation size={20} />
                  Search Near Me
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {stores && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 pt-4 border-t border-white/10"
              >
                {stores.map((store, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={store.name} 
                    className="flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 border-2 border-white/10 rounded-none transition-colors cursor-pointer shadow-[4px_4px_0px_0px_transparent] hover:shadow-[4px_4px_0px_0px_#E31837]"
                  >
                    <div>
                      <h4 className="font-sans font-bold text-xl mb-1">{store.name}</h4>
                      <p className="font-sans text-gray-400 text-sm">{store.address}</p>
                    </div>
                    <div className="text-right">
                      <span className="block font-display text-2xl text-dp-red mb-1">{store.distance}</span>
                      <span className={`font-sans text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-none border ${store.stock === 'In Stock' ? 'bg-green-500/20 text-green-400 border-green-500' : 'bg-orange-500/20 text-orange-400 border-orange-500'}`}>
                        {store.stock}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
