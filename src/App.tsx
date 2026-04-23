import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import FlavorExplorer from './components/FlavorExplorer';
import Mystery23 from './components/Mystery23';
import ShopPDP from './components/ShopPDP';
import Locator from './components/Locator';
import Quiz from './components/Quiz';
import SocialWall from './components/SocialWall';
import Rewards from './components/Rewards';
import Footer from './components/Footer';

export default function App() {
  const [preferredFlavor, setPreferredFlavor] = useState<'Original' | 'Zero Sugar'>('Original');

  // Dynamic Personalization logic - initialized from localStorage
  useEffect(() => {
    const storedPref = localStorage.getItem('dp-preferred-flavor');
    if (storedPref === 'Zero Sugar') {
      setPreferredFlavor('Zero Sugar');
    }
  }, []);

  const handleFlavorPreference = (flavor: 'Original' | 'Zero Sugar') => {
    if (flavor === 'Original') {
      setPreferredFlavor(flavor);
      localStorage.setItem('dp-preferred-flavor', flavor);
    } else {
      // If choosing Zero Sugar, increment a counter
      const currentClicks = parseInt(localStorage.getItem('dp-zero-clicks') || '0', 10);
      const newClicks = currentClicks + 1;
      localStorage.setItem('dp-zero-clicks', newClicks.toString());
      
      // Personalize after 2 clicks
      if (newClicks >= 2) {
        setPreferredFlavor('Zero Sugar');
        localStorage.setItem('dp-preferred-flavor', 'Zero Sugar');
      } else if (preferredFlavor === 'Original') {
          // Temporarily set it visually down below perhaps, but the layout remains original 
          // to adhere strictly to the "clicks twice" rule from prompt.
      }
    }
  };

  return (
    <div className="min-h-screen bg-dp-cream text-dp-black">
      <Hero preferredFlavor={preferredFlavor} />
      <FlavorExplorer onPrefChange={handleFlavorPreference} />
      <Mystery23 />
      <ShopPDP />
      <Locator />
      <Quiz />
      <SocialWall />
      <Rewards />
      <Footer />
    </div>
  );
}
