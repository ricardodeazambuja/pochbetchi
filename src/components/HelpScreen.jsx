import React, { useState } from 'react';
import { BODY_COLORS, SPECIES } from '../genetics/constants';

const HelpScreen = ({ onClose }) => {
  const [tab, setTab] = useState('basics');
  
  return (
    <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl max-w-sm w-full max-h-[85vh] overflow-hidden shadow-2xl border-2 border-gray-300"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 flex justify-between items-center">
          <h2 className="text-white font-bold text-lg">📖 Pochibete Guide</h2>
          <button onClick={onClose} className="text-white hover:text-gray-200 text-2xl leading-none">&times;</button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'basics', label: '🎮 Basics' },
            { id: 'dna', label: '🧬 DNA' },
            { id: 'species', label: '🐾 Species' },
            { id: 'growth', label: '📈 Growth' },
            { id: 'records', label: '🏆 Records' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2 text-xs font-semibold transition-colors ${
                tab === t.id ? 'bg-pink-100 text-pink-600 border-b-2 border-pink-500' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        
        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh] text-sm text-gray-700 space-y-3">
          {tab === 'basics' && (
            <>
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🎯 Goal</h3>
                <p>Keep your Pochbetchi alive and happy! Monitor their stats and take care of their needs.</p>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">📊 Stats</h3>
                <ul className="space-y-1 ml-2">
                  <li><span className="font-semibold">🍖 Hunger</span> - Feed your pet to keep this up</li>
                  <li><span className="font-semibold">💖 Happiness</span> - Play and give treats!</li>
                  <li><span className="font-semibold">⚡ Energy</span> - Let them sleep to recover</li>
                  <li><span className="font-semibold">❤️ Health</span> - Drops when other stats are critical (&lt;20). If it hits 0, your pet dies!</li>
                </ul>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🍽️ Actions</h3>
                <ul className="space-y-1 ml-2">
                  <li><span className="font-semibold text-green-600">Food</span> - Different foods have different effects. 🍁 Maple Syrup and 🍟 Poutine are Canadian favorites!</li>
                  <li><span className="font-semibold text-pink-600">Play</span> - Increases happiness but uses energy</li>
                  <li><span className="font-semibold text-blue-600">Care</span> - Sleep recovers energy, medicine heals</li>
                </ul>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">⏱️ Time Speed</h3>
                <p>Use the slider to control how fast time passes: from 1x (real-time) to 10,000x (1 week per minute)!</p>
                <ul className="space-y-1 ml-2">
                  <li><span className="font-semibold">1x</span> - Real time (default)</li>
                  <li><span className="font-semibold">10,000x</span> - Max speed (1 week game-time per 1 minute real-time)</li>
                </ul>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">💾 Saving</h3>
                <p>Your pet is auto-saved to your browser every 30 seconds (real-time). Offline time is calculated when you return (up to 24 hours of real-time equivalent).</p>
              </section>
            </>
          )}
          
          {tab === 'dna' && (
            <>
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🧬 What is DNA?</h3>
                <p>Each pet has a unique 12-character DNA code. This code determines EVERYTHING about your pet!</p>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🎲 Randomness</h3>
                <p>With 16 characters × 12 positions, there are <span className="font-bold">281 trillion+</span> possible combinations. Every pet is virtually unique!</p>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🎨 What DNA Controls</h3>
                <ul className="space-y-1 ml-2">
                  <li><span className="font-semibold">Appearance</span> - Species, colors, eyes, mouth, limbs, patterns, accessories</li>
                  <li><span className="font-semibold">Personality</span> - Appetite, playfulness, laziness, resilience</li>
                  <li><span className="font-semibold">Preferences</span> - Favorite foods and activities</li>
                </ul>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">⭐ Preferences Matter!</h3>
                <p>Each pet has hidden food and activity preferences. Giving them their favorites provides <span className="font-bold text-green-600">bonus effects</span> (up to 1.5x)!</p>
                <p className="mt-1 text-xs text-gray-500">Check the "Show Traits" panel to see your pet's preferences (including their DNA).</p>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🔧 Debug</h3>
                <p>Open browser console and try:</p>
                <code className="block bg-gray-100 p-2 rounded text-xs mt-1">
                  POCHE.getState()<br/>
                  POCHE.setStat('hunger', 50)<br/>
                  POCHE.reset()
                </code>
              </section>
            </>
          )}
          
          {tab === 'species' && (
            <>
              <section>
                <h3 className="font-bold text-gray-800 mb-2">🐾 10 Species Types</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[ 
                    { name: 'Blob', desc: 'Classic squishy', emoji: '🫧' },
                    { name: 'Bean', desc: 'Tall & wobbly', emoji: '🫘' },
                    { name: 'Bunny', desc: 'Round with big ears', emoji: '🐰' },
                    { name: 'Bear', desc: 'Chubby & round', emoji: '🐻' },
                    { name: 'Bird', desc: 'Duck-like body', emoji: '🐦' },
                    { name: 'Alien', desc: 'Antenna on top', emoji: '👽' },
                    { name: 'Jelly', desc: 'Wiggly worm', emoji: '🪼' },
                    { name: 'Star', desc: 'Flower pot head', emoji: '⭐' },
                    { name: 'Cat', desc: 'Pointy ears', emoji: '🐱' },
                    { name: 'Ghost', desc: 'Spooky classic', emoji: '👻' },
                  ].map(s => (
                    <div key={s.name} className="bg-gray-50 rounded-lg p-2">
                      <span className="text-lg">{s.emoji}</span>
                      <span className="font-semibold ml-1">{s.name}</span>
                      <p className="text-xs text-gray-500">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🎨 16 Colors</h3>
                <div className="flex flex-wrap gap-1">
                  {BODY_COLORS.map((c, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: c }} title={c}/>
                  ))}
                </div>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">✨ Variations</h3>
                <ul className="space-y-1 ml-2 text-xs">
                  <li>8 eye styles (classic, anime, lazy, wide, angry...)</li>
                  <li>6 mouth styles (smile, neutral, o, duck beak, :3, open happy...)</li>
                  <li>4 arm styles (including none)</li>
                  <li>4 leg styles (including none)</li>
                  <li>Spots or stripes patterns</li>
                  <li>7 accessories (crown, ribbon, propeller hat, glasses, sparkle, flower, halo)</li>
                  <li>Blush cheeks (random)</li>
                </ul>
              </section>
            </>
          )}
          
          {tab === 'growth' && (
            <>
              <section>
                <h3 className="font-bold text-gray-800 mb-1">📈 Growth Stages</h3>
                <p className="mb-2">Your pet evolves over time, unlocking new features!</p>
                <div className="space-y-2">
                  {[
                    { stage: '🥚 Egg', time: '0-1m', features: 'Just an egg with cracks' },
                    { stage: '👶 Baby', time: '1m-24h', features: 'Body, eyes, mouth' },
                    { stage: '💒 Child', time: '1d-3d', features: '+ Blush, arms, legs' },
                    { stage: '🧑 Teen', time: '3d-7d', features: '+ Patterns (spots/stripes)' },
                    { stage: '🧑‍🦱 Adult', time: '7d+', features: '+ Accessories unlocked!' },
                  ].map(s => (
                    <div key={s.stage} className="bg-gray-50 rounded-lg p-2">
                      <div className="flex justify-between">
                        <span className="font-semibold">{s.stage}</span>
                        <span className="text-xs text-gray-500">{s.time}</span>
                      </div>
                      <p className="text-xs text-gray-600">{s.features}</p>
                    </div>
                  ))}
                </div>
              </section>
              
              <section>
                <h3 className="font-bold text-gray-800 mb-1">⚡ Speed Up Growth</h3>
                <p>Use the time slider to accelerate time and see your pet grow faster!</p>
                <code className="block bg-gray-100 p-2 rounded text-xs mt-1">
                  POCHE.setAge(25 * 60) // Jump to 25 hours
                </code>
              </section>
            </>
          )}

          {tab === 'records' && (
            <>
              <section>
                <h3 className="font-bold text-gray-800 mb-1">🏆 Hall of Memories</h3>
                <p className="mb-2">This is where your past pets rest. Each entry shows:</p>
                <ul className="space-y-1 ml-2">
                  <li><span className="font-semibold">Name & Species:</span> The pet's name and type.</li>
                  <li><span className="font-semibold">Lifespan:</span> How long the pet lived.</li>
                  <li><span className="font-semibold">Passing Date:</span> When the pet passed away.</li>
                  <li><span className="font-semibold">Mini-Stats Bars:</span> These three small bars represent the pet's final Hunger (green), Happiness (pink), and Energy (blue) levels when it passed. A full bar means the stat was high, an empty bar means it was low.</li>
                </ul>
                <p className="mt-2 text-xs text-gray-500">Only pets that passed away (health reached 0) or were manually reset are added to the Hall of Memories.</p>
              </section>
              <section>
                <h3 className="font-bold text-gray-800 mb-1">✨ Pet Personalities</h3>
                <p>Every pet is unique! Even two of the same species can have different personalities and preferences based on their DNA. Check the 'DNA' tab for more on this!</p>
              </section>
            </>
          )}
        </div>
        
        {/* Footer */}
        <div className="border-t border-gray-200 p-3 bg-gray-50">
          <p className="text-center text-xs text-gray-500">
            🍁 Pochibete - Your Canadian Virtual Pet 🍁<br/>
            <span className="text-[10px]">(From French: Poche 'Pocket' + Bête 'Pet')</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default HelpScreen;
