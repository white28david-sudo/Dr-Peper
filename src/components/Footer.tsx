export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-display text-4xl uppercase tracking-tighter mb-6">
              Dr Pepper
            </h2>
            <p className="font-sans text-gray-400 max-w-sm text-sm leading-relaxed">
              Est. 1885. The authentic blend of 23 flavors. Nothing else compares.
            </p>
          </div>
          <div>
            <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-6 text-gray-500">Shop</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Original</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Zero Sugar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Merch</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-6 text-gray-500">Explore</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Find A Store</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pepper Perks</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Dr Pepper/Seven Up, Inc.</p>
          <div className="flex gap-6 uppercase tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
