import React, { useState } from 'react';

const DEFAULT_NAMES = [
  'Pochbetchi', 'Blep', 'Mochi', 'Nugget', 'Pip', 'Spud', 'Waffles', 'Bean', 'Tofu', 'Pebble',
  'Poutine', 'Timbits', 'Maple', 'Gumbo', 'Sushi', 'Kimchi', 'Toast', 'Bagel', 'Croissant',
  'Bloop', 'Squeak', 'Noodle', 'Fuzz', 'Boing', 'Zoom', 'Glitch', 'Pixel', 'Gizmo',
  'Chou', 'Minou', 'Patate', 'Ti-Loup', 'Bubbles', 'Spark', 'Cloud', 'Squish', 'Jelly',
  'Dumpling', 'Peanut', 'Cashew', 'Walnut', 'Pistachio', 'Acorn', 'Biscuit', 'Cookie',
  'Muffin', 'Donut', 'Brownie', 'Cupcake', 'Pancake', 'Omelet', 'Taco', 'Burrito',
  'Nachos', 'Salsa', 'Guac', 'Chips', 'Pretzel', 'Popcorn', 'Soda', 'Cola',
  'Fizz', 'Slushie', 'Shake', 'Smoothie', 'Juice', 'Tea', 'Coffee', 'Latte',
  'Mocha', 'Espresso', 'Cocoa', 'Milk', 'Water', 'Ice', 'Snow', 'Rain',
  'Wind', 'Storm', 'Thunder', 'Lightning', 'Sun', 'Moon', 'Star', 'Sky'
];

const NamePrompt = ({ onNameSubmit }) => {
  const [name, setName] = useState('');
  const [randomName] = useState(() => DEFAULT_NAMES[Math.floor(Math.random() * DEFAULT_NAMES.length)]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onNameSubmit(name.trim() || randomName);
  };

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-xs w-full p-6 shadow-2xl border-4 border-pink-400 text-center animate-bounce-in">
        <div className="text-6xl mb-4">🥚</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">An Egg Appears!</h2>
        <p className="text-sm text-gray-600 mb-4">Who is hiding inside?</p>
        
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={randomName}
            maxLength={12}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-pink-500 focus:outline-none text-center font-bold text-gray-700"
            autoFocus
          />
          <button
            type="submit"
            className="w-full py-3 bg-pink-500 hover:bg-pink-400 text-white font-bold rounded-xl shadow-md transition-transform active:scale-95"
          >
            Hatch! ✨
          </button>
        </form>
      </div>
    </div>
  );
};

export default NamePrompt;
