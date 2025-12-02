import React from 'react';
import PixelPet from './PixelPet';

const DeathScreen = ({ gameAge, onReset, dna, petName }) => {
  const hours = Math.floor(gameAge / 1000 / 60 / 60);
  const mins = Math.floor((gameAge / 1000 / 60) % 60);
  return (
    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50 p-4">
      <div className="w-32 h-32 bg-white/10 rounded-full mb-4 flex items-center justify-center border-2 border-white/20">
        <PixelPet mood="dead" isSleeping={false} currentAnim={null} dna={dna} gameAgeMs={gameAge} />
      </div>
      <h2 className="text-2xl font-bold text-gray-300 mb-2">{petName} has passed away... 😢</h2>
      <p className="text-gray-400 mb-2">Lived for {hours}h {mins}m</p>
      <p className="text-gray-500 text-xs mb-4 font-mono">DNA: {dna}</p>
      <button onClick={onReset} className="px-6 py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg border-b-4 border-pink-800">
        🥚 Hatch New Friend
      </button>
      <p className="text-gray-500 text-xs mt-2">A unique new friend awaits!</p>
    </div>
  );
};

export default DeathScreen;
