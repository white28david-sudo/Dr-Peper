import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, MapPin, X } from 'lucide-react';
import { FLAVORS } from '../lib/data';

export default function ShopPDP() {
  const [activeTab, setActiveTab] = useState('details');
  const [selectedSize, setSelectedSize] = useState('12pk');
  const flavor = FLAVORS[0]; // Example locking to Original for demo

  return (
    <section className="py-24 bg-white relative" id="shop">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        
        {/* Product Imagery */}
        <div className="sticky top-24 bg-[#F5F5DC] rounded-none p-12 aspect-square flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] border-2 border-dp-maroon/10">
          <motion.img 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600"
            alt="Dr Pepper Original Can"
            className="w-2/3 h-auto drop-shadow-2xl mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Product Details */}
        <div className="pt-8">
          <div className="flex gap-2 mb-6">
            <span className="text-xs font-sans font-bold uppercase tracking-wider bg-dp-maroon text-white px-3 py-1 rounded-none">
              Bestseller
            </span>
            <span className="text-xs font-sans font-bold uppercase tracking-wider border-2 border-dp-maroon text-dp-maroon px-3 py-1 rounded-none">
              Classic Collection
            </span>
          </div>

          <h2 className="font-serif font-black tracking-tighter text-5xl md:text-7xl uppercase mb-4 text-dp-black">
            Original <span className="text-dp-red">Dr Pepper</span>
          </h2>
          
          <p className="font-sans text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            The authentic, original 23 flavors. Nothing else tastes quite like it, and nothing else compares.
          </p>

          {/* Size Selector */}
          <div className="mb-10">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Pack Size</h4>
            <div className="flex gap-4">
              {['Single', '6pk', '12pk', '24pk'].map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-none border-2 font-display text-xl uppercase transition-colors ${
                    selectedSize === size 
                    ? 'border-dp-maroon bg-dp-maroon text-white shadow-[4px_4px_0px_0px_#111111]' 
                    : 'border-gray-200 text-gray-600 hover:border-dp-maroon'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-8 flex gap-8">
            <button 
              onClick={() => setActiveTab('details')}
              className={`pb-4 font-sans font-semibold uppercase tracking-wider text-sm transition-colors relative ${activeTab === 'details' ? 'text-dp-black' : 'text-gray-400'}`}
            >
              Flavor Profile
              {activeTab === 'details' && (
                <motion.div layoutId="tab-underline" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-dp-maroon" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab('pairings')}
              className={`pb-4 font-sans font-semibold uppercase tracking-wider text-sm transition-colors relative ${activeTab === 'pairings' ? 'text-dp-black' : 'text-gray-400'}`}
            >
              Perfect Pairings
              {activeTab === 'pairings' && (
                <motion.div layoutId="tab-underline" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-dp-maroon" />
              )}
            </button>
          </div>

          <div className="min-h-[150px] mb-12">
            <AnimatePresence mode="wait">
              {activeTab === 'details' ? (
                <motion.div 
                  key="details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-2 gap-6"
                >
                  <div>
                    <strong className="block font-serif text-lg mb-1">Notes</strong>
                    <span className="text-gray-600 font-sans">Spicy, Smooth, Sweet</span>
                  </div>
                  <div>
                    <strong className="block font-serif text-lg mb-1">Carbonation</strong>
                    <span className="text-gray-600 font-sans">Crisp & Bitey</span>
                  </div>
                  <div>
                    <strong className="block font-serif text-lg mb-1">Caffeine</strong>
                    <span className="text-gray-600 font-sans">41mg / 12 fl oz</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="pairings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex gap-4"
                >
                  <div className="bg-[#F5F5DC] p-6 rounded-none flex-1 border-2 border-dp-maroon/10 shadow-[4px_4px_0px_0px_#711F25]">
                    <strong className="block font-serif text-xl mb-2 text-dp-maroon">Brisket BBQ</strong>
                    <p className="text-sm font-sans text-gray-600">The smoky fat of a good brisket is cut perfectly by the 23 flavors.</p>
                  </div>
                  <div className="bg-[#F5F5DC] p-6 rounded-none flex-1 border-2 border-dp-maroon/10 shadow-[4px_4px_0px_0px_#711F25]">
                    <strong className="block font-serif text-xl mb-2 text-dp-maroon">Salty Pretzels</strong>
                    <p className="text-sm font-sans text-gray-600">Sweet and salty classic combination for afternoon snacking.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-dp-black hover:translate-y-1 hover:translate-x-1 text-white font-sans font-bold uppercase tracking-wider py-5 rounded-none shadow-[4px_4px_0px_0px_#711F25] transition-all flex items-center justify-center gap-2">
              <ShoppingBag size={20} />
              Buy Now
            </button>
            <button className="flex-1 bg-dp-red hover:translate-y-1 hover:translate-x-1 text-white font-sans font-bold uppercase tracking-wider py-5 rounded-none shadow-[4px_4px_0px_0px_#711F25] transition-all flex items-center justify-center gap-2">
              <MapPin size={20} />
              Find in Store
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
