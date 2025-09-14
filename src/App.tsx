import React from 'react';
import Hero from './components/Hero';
import ForWho from './components/ForWho';
import ProductVolume1 from './components/ProductVolume1';
import PreSale from './components/PreSale';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ForWho />
      <ProductVolume1 />
      <PreSale />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;