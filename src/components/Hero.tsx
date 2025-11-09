import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-green-600 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-white bg-opacity-20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">100% Organik & Segar</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Sayuran Segar dari Kebun
          </h2>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Temukan sayuran organik kualitas premium yang diantar segar ke depan pintu Anda. Makan sehat dimulai di sini!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
