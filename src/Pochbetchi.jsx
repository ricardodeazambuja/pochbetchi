import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import PixelPet from './components/PixelPet';
import { StatBar, ActionButton, TraitBar } from './components/UI';
import HelpScreen from './components/HelpScreen';
import DeathScreen from './components/DeathScreen';
import NamePrompt from './components/NamePrompt';
import HistoryScreen from './components/HistoryScreen';
import { generateDNA, generatePetTraits } from './genetics/dna';
import { SPECIES } from './genetics/constants';
import { log } from './utils/logger';
import { 
  TICK_INTERVAL_MS, 
  SAVE_INTERVAL_MS, 
  STORAGE_KEY,
  STORAGE_KEY_HISTORY,
  BASE_DECAY_RATES,
  HEALTH_DECAY_THRESHOLD,
  HEALTH_DECAY_RATE,
  BASE_HEALTH_RECOVERY_RATE,
  ACTIONS,
  FOOD_CATEGORIES,
  ACTIVITY_CATEGORIES,
  SLEEP_EFFECTS
} from './engine/constants';
import { getGrowthStage, getMood } from './engine/gameLogic';

// Helper to create default state (used for reset)
const createDefaultState = (name = 'Pochbetchi') => {
  const dna = generateDNA();
  return {
    pet: { name, dna, stats: { hunger: 80, happiness: 80, energy: 80, health: 100 }, isSleeping: false, isDead: false },
    settings: { timeScale: 1 },
    meta: { lastTickTime: Date.now(), gameAgeMs: 0, lastSaveTime: 0 },
    cooldowns: {},
  };
};

// Helper to load state
const loadStateFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const parsed = JSON.parse(saved);
    log.load('Found save:', parsed);

    if (parsed.pet.isDead) return parsed;

    const now = Date.now();
    const offlineMs = now - parsed.meta.lastTickTime;
    // Cap offline progress at 24 hours real time equivalent
    const offlineGameMs = Math.min(offlineMs * parsed.settings.timeScale, 24 * 60 * 60 * 1000);
    const decaySeconds = offlineGameMs / 1000;

    const loadedTraits = generatePetTraits(parsed.pet.dna);
    const decayRates = {
      hunger: BASE_DECAY_RATES.hunger * (0.5 + loadedTraits.personality.appetite / 100),
      happiness: BASE_DECAY_RATES.happiness * (0.5 + (100 - loadedTraits.personality.playfulness) / 100),
      energy: BASE_DECAY_RATES.energy * (0.5 + loadedTraits.personality.laziness / 100),
    };

    const newStats = { ...parsed.pet.stats };
    let isDead = false;

    if (!parsed.pet.isSleeping) {
      Object.keys(decayRates).forEach(stat => {
        newStats[stat] = Math.max(0, newStats[stat] - decayRates[stat] * decaySeconds);
      });
    } else {
      Object.keys(SLEEP_EFFECTS).forEach(stat => {
        if (newStats[stat] !== undefined) {
          newStats[stat] = Math.max(0, Math.min(100, newStats[stat] + SLEEP_EFFECTS[stat] * decaySeconds));
        }
      });
    }

    const criticalStats = ['hunger', 'happiness', 'energy'].filter(s => newStats[s] < HEALTH_DECAY_THRESHOLD);
    if (criticalStats.length > 0) {
      newStats.health = Math.max(0, newStats.health - HEALTH_DECAY_RATE * criticalStats.length * decaySeconds);
      if (newStats.health <= 0) {
        isDead = true;
        log.death('Pet died offline!');
      }
    }

    return {
      ...parsed,
      pet: { ...parsed.pet, stats: newStats, isDead },
      meta: {
        ...parsed.meta,
        lastTickTime: now,
        gameAgeMs: parsed.meta.gameAgeMs + offlineGameMs
      },
      cooldowns: parsed.cooldowns || {}
    };

  } catch (e) {
    console.error('Failed to load state:', e);
    return null;
  }
};

// Load History
const loadHistory = () => {
  try {
    const h = localStorage.getItem(STORAGE_KEY_HISTORY);
    return h ? JSON.parse(h) : [];
  } catch (e) {
    return [];
  }
};

// ============================================
// MAIN COMPONENT
// ============================================
export default function Pochbetchi() {
  // State Initialization
  const [gameState, setGameState] = useState(() => {
    const loaded = loadStateFromStorage();
    return loaded || createDefaultState(); 
  });
  
  const [isNaming, setIsNaming] = useState(() => !loadStateFromStorage());
  const [history, setHistory] = useState(() => loadHistory());
  const [showHistory, setShowHistory] = useState(false);

  const [currentAnim, setCurrentAnim] = useState(null);
  const [showTraits, setShowTraits] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const lastSaveRef = useRef(Date.now());

  const { pet, settings, meta, cooldowns } = gameState;
  const traits = useMemo(() => generatePetTraits(pet.dna), [pet.dna]);
  const stage = getGrowthStage(meta.gameAgeMs);

  // Save History Effect
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  }, [history]);

  const addToHistory = useCallback((currentPet, currentMeta) => {
    const traits = generatePetTraits(currentPet.dna);
    const record = {
      name: currentPet.name,
      dna: currentPet.dna,
      birthDate: Date.now() - (currentMeta.gameAgeMs / settings.timeScale), 
      deathDate: Date.now(),
      age: currentMeta.gameAgeMs,
      speciesName: SPECIES[traits.physical.species],
      speciesIcon: ['🫧','🫘','🐰','🐻','🐦','👽','🪼','⭐','🐱','👻'][traits.physical.species], 
      finalStats: currentPet.stats
    };
    setHistory(prev => [...prev, record]);
  }, [settings.timeScale]);

  const getDecayRates = useCallback(() => {
    const { personality } = traits;
    return {
      hunger: BASE_DECAY_RATES.hunger * (0.5 + personality.appetite / 100),
      happiness: BASE_DECAY_RATES.happiness * (0.5 + (100 - personality.playfulness) / 100),
      energy: BASE_DECAY_RATES.energy * (0.5 + personality.laziness / 100),
    };
  }, [traits]);

  const getActionBonus = useCallback((actionKey) => {
    const foodCat = FOOD_CATEGORIES[actionKey];
    const actCat = ACTIVITY_CATEGORIES[actionKey];
    if (foodCat) return (traits.foodPrefs[foodCat] || 50) / 100;
    if (actCat) return (traits.activityPrefs[actCat] || 50) / 100;
    return 1;
  }, [traits]);

  const saveGame = useCallback(() => {
    if (isNaming) return; 
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...gameState, meta: { ...gameState.meta, lastTickTime: Date.now() } }));
      log.save('Saved');
    } catch (e) { console.error('Failed to save:', e); }
  }, [gameState, isNaming]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') saveGame();
    };
    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', saveGame);
    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', saveGame);
    };
  }, [saveGame]);

  // Tick Loop
  useEffect(() => {
    if (pet.isDead || isNaming) return; 
    const decayRates = getDecayRates();
    const healthRecovery = BASE_HEALTH_RECOVERY_RATE * (0.5 + traits.personality.resilience / 100);
    
    const interval = setInterval(() => {
      log.time('tick');
      setGameState(prev => {
        if (prev.pet.isDead) return prev;
        const now = Date.now();
        const realDeltaMs = now - prev.meta.lastTickTime;
        const gameDeltaMs = realDeltaMs * prev.settings.timeScale;
        const gameDeltaSec = gameDeltaMs / 1000;
        
        const newStats = { ...prev.pet.stats };
        if (prev.pet.isSleeping) {
          Object.keys(SLEEP_EFFECTS).forEach(stat => { if (newStats[stat] !== undefined) newStats[stat] = Math.max(0, Math.min(100, newStats[stat] + SLEEP_EFFECTS[stat] * gameDeltaSec)); });
        } else {
          Object.keys(decayRates).forEach(stat => { newStats[stat] = Math.max(0, newStats[stat] - decayRates[stat] * gameDeltaSec); });
        }
        
        const criticalStats = ['hunger', 'happiness', 'energy'].filter(s => newStats[s] < HEALTH_DECAY_THRESHOLD);
        if (criticalStats.length > 0) {
          newStats.health = Math.max(0, newStats.health - HEALTH_DECAY_RATE * criticalStats.length * gameDeltaSec);
        } else if (newStats.health < 100) {
          newStats.health = Math.min(100, newStats.health + healthRecovery * gameDeltaSec);
        }
        
        let isDead = newStats.health <= 0;
        if (isDead) log.death('Pet died!');
        
        const newCooldowns = { ...prev.cooldowns };
        Object.keys(newCooldowns).forEach(a => { newCooldowns[a] = Math.max(0, newCooldowns[a] - gameDeltaMs); });
        
        const newGameAge = prev.meta.gameAgeMs + gameDeltaMs;
        
        return { ...prev, pet: { ...prev.pet, stats: newStats, isDead }, meta: { ...prev.meta, lastTickTime: now, gameAgeMs: newGameAge }, cooldowns: newCooldowns };
      });
    }, TICK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [pet.isDead, isNaming, getDecayRates, traits.personality.resilience]);

  // Auto-save (Fixed interval regardless of speed)
  useEffect(() => {
    const now = Date.now();
    if (!isNaming && now - lastSaveRef.current > SAVE_INTERVAL_MS) { 
        saveGame(); 
        lastSaveRef.current = now; 
    }
  }, [gameState, saveGame, isNaming]);

  const doAction = (actionKey) => {
    const action = ACTIONS[actionKey];
    if (!action) return;
    if (action.toggle) {
      setGameState(prev => ({ ...prev, pet: { ...prev.pet, [action.toggle]: !prev.pet[action.toggle] } }));
      log.action(`${actionKey} toggled`);
      return;
    }
    if (cooldowns[actionKey] > 0 || (pet.isSleeping && action.type !== 'rest')) return;
    
    const bonus = getActionBonus(actionKey);
    log.action(`${actionKey} with bonus ${bonus.toFixed(2)}`);
    if (action.animation) { setCurrentAnim(action.animation); setTimeout(() => setCurrentAnim(null), 800); }
    
    setGameState(prev => {
      const newStats = { ...prev.pet.stats };
      Object.entries(action.effects).forEach(([stat, val]) => {
        const modified = val > 0 ? val * (0.5 + bonus) : val;
        newStats[stat] = Math.max(0, Math.min(100, newStats[stat] + modified));
      });
      return { ...prev, pet: { ...prev.pet, stats: newStats }, cooldowns: { ...prev.cooldowns, [actionKey]: action.cooldown || 0 } };
    });
  };

  // Logarithmic slider change handler
  const handleSpeedChange = (e) => {
      const val = parseFloat(e.target.value); // 0 to 4
      const scale = Math.pow(10, val);
      setGameState(prev => ({ ...prev, settings: { ...prev.settings, timeScale: scale } }));
  };

  // Calculate slider position from current scale
  const getSliderValue = () => {
      return Math.log10(settings.timeScale);
  };

  const formatSpeed = (s) => {
      if (s >= 10000) return "MAX (1wk/min)";
      if (s >= 1000) return Math.round(s) + "x";
      if (s >= 100) return Math.round(s) + "x";
      if (s >= 10) return Math.round(s) + "x";
      return s.toFixed(1) + "x";
  };
  
  const startNewPetFlow = () => {
    if (pet.isDead) {
      addToHistory(pet, meta);
    }
    setIsNaming(true);
  };

  const handleNameSubmit = (name) => {
    localStorage.removeItem(STORAGE_KEY);
    const newState = createDefaultState(name);
    newState.settings.timeScale = settings.timeScale;
    
    setGameState(newState);
    setIsNaming(false);
    log.dna('New pet created:', name);
  };

  // Debug API
  useEffect(() => {
    const DEBUG = true;
    if (DEBUG) {
      window.TAMA = window.POCHE = {
        getState: () => gameState,
        setStat: (stat, val) => setGameState(prev => ({ ...prev, pet: { ...prev.pet, stats: { ...prev.pet.stats, [stat]: Math.max(0, Math.min(100, val)) } } })),
        kill: () => setGameState(prev => ({ ...prev, pet: { ...prev.pet, stats: { ...prev.pet.stats, health: 0 }, isDead: true } })),
        reset: startNewPetFlow
      };
    }
  }, [gameState]);

  const mood = getMood(pet.stats, pet.isDead);
  const gameAgeHours = Math.floor(meta.gameAgeMs / 1000 / 60 / 60);
  const gameAgeDays = Math.floor(gameAgeHours / 24);
  const displayHours = gameAgeHours % 24;
  
  const foodActions = Object.entries(ACTIONS).filter(([, a]) => a.type === 'food');
  const playActions = Object.entries(ACTIONS).filter(([, a]) => a.type === 'play');
  const restActions = Object.entries(ACTIONS).filter(([, a]) => a.type === 'rest');
  const speciesName = SPECIES[traits.physical.species];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200 flex flex-col items-center p-3 select-none relative overflow-auto">
      {isNaming && <NamePrompt onNameSubmit={handleNameSubmit} />}
      {pet.isDead && !isNaming && <DeathScreen gameAge={meta.gameAgeMs} onReset={startNewPetFlow} dna={pet.dna} petName={pet.name}/>}
      {showHelp && <HelpScreen onClose={() => setShowHelp(false)} />}
      {showHistory && <HistoryScreen history={history} onClose={() => setShowHistory(false)} />}
      
      <div className="text-center mb-1">
        <h1 className="text-xl font-bold text-gray-800 drop-shadow flex items-center justify-center gap-2">
          🍁 {pet.name} 🍁
        </h1>
        <p className="text-xs text-gray-600">
          {gameAgeDays > 0 ? `${gameAgeDays}d ` : ''}{displayHours}h • {stage.name} {speciesName} • {mood}
        </p>
      </div>

      <div className="w-full max-w-xs bg-white/80 rounded-xl p-2 mb-2 space-y-1 border-2 border-gray-300 shadow-lg">
        <StatBar value={pet.stats.hunger} color="#4ADE80" icon="🍖"/>
        <StatBar value={pet.stats.happiness} color="#F472B6" icon="💖"/>
        <StatBar value={pet.stats.energy} color="#60A5FA" icon="⚡"/>
        <StatBar value={pet.stats.health} color="#EF4444" icon="❤️"/>
      </div>

      <div className="relative flex items-center justify-center w-32 h-32 bg-white/60 rounded-2xl border-2 border-gray-300 shadow-lg mb-2">
        <PixelPet mood={mood} isSleeping={pet.isSleeping} currentAnim={currentAnim} dna={pet.dna} gameAgeMs={meta.gameAgeMs}/>
      </div>

      <button onClick={() => setShowTraits(!showTraits)} className="text-xs text-gray-600 hover:text-pink-500 mb-2">
        {showTraits ? '▲ Hide' : '▼ Show'} Traits
      </button>
      
      {showTraits && (
        <div className="w-full max-w-xs bg-white/80 rounded-xl p-2 mb-2 border-2 border-gray-300 space-y-2">
          <div className="text-center mb-2 border-b border-gray-200 pb-1">
             <span className="text-[10px] text-gray-500 font-mono tracking-widest">{pet.dna}</span>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1 font-semibold">Personality</div>
            <TraitBar label="Appetite" value={traits.personality.appetite} color="#4ADE80"/>
            <TraitBar label="Playful" value={traits.personality.playfulness} color="#F472B6"/>
            <TraitBar label="Lazy" value={traits.personality.laziness} color="#60A5FA"/>
            <TraitBar label="Resilient" value={traits.personality.resilience} color="#EF4444"/>
          </div>
          <div>
            <div className="text-xs text-gray-600 mb-1 font-semibold">Food Preferences</div>
            <div className="flex flex-wrap gap-1 text-xs">
              {Object.entries(traits.foodPrefs).map(([k, v]) => (
                <span key={k} className={`px-1.5 py-0.5 rounded text-white ${v >= 80 ? 'bg-green-500' : v >= 50 ? 'bg-gray-400' : 'bg-gray-300'}`}>
                  {k === 'canadian' ? '🍁' : k === 'meat' ? '🍖' : k === 'fruit' ? '🍎' : k === 'sweets' ? '🍰' : '🥗'} {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-xs space-y-1.5 mb-2">
        <div className="bg-white/80 rounded-xl p-1.5 border-2 border-gray-300">
          <div className="text-[10px] text-gray-500 mb-1 ml-1 font-semibold">🍽️ Food</div>
          <div className="flex gap-1.5 justify-center flex-wrap">
            {foodActions.map(([key, action]) => <ActionButton key={key} actionKey={key} action={action} onAction={doAction} cooldown={cooldowns[key] || 0} disabled={pet.isSleeping || pet.isDead || isNaming}/>)}
          </div>
        </div>
        <div className="bg-white/80 rounded-xl p-1.5 border-2 border-gray-300">
          <div className="text-[10px] text-gray-500 mb-1 ml-1 font-semibold">🎮 Play</div>
          <div className="flex gap-1.5 justify-center flex-wrap">
            {playActions.map(([key, action]) => <ActionButton key={key} actionKey={key} action={action} onAction={doAction} cooldown={cooldowns[key] || 0} disabled={pet.isSleeping || pet.isDead || isNaming}/>)}
          </div>
        </div>
        <div className="bg-white/80 rounded-xl p-1.5 border-2 border-gray-300">
          <div className="text-[10px] text-gray-500 mb-1 ml-1 font-semibold">💤 Care</div>
          <div className="flex gap-1.5 justify-center">
            {restActions.map(([key, action]) => <ActionButton key={key} actionKey={key} action={action} onAction={doAction} cooldown={cooldowns[key] || 0} disabled={pet.isDead || isNaming} isActive={action.toggle && pet[action.toggle]}/>)}
          </div>
        </div>
      </div>

      <div className="w-full max-w-xs bg-white/80 rounded-xl p-2 border-2 border-gray-300">
        <div className="flex items-center justify-between mb-1">
          <span className="text-gray-600 text-xs font-semibold">⏱️ Speed</span>
          <span className="text-gray-800 font-mono text-xs">{formatSpeed(settings.timeScale)}</span>
        </div>
        {/* Logarithmic Slider 0 to 4 (1x to 10000x) */}
        <input 
          type="range" 
          min="0" 
          max="4" 
          step="0.01" 
          value={getSliderValue()} 
          onChange={handleSpeedChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-pink-500"
        />
      </div>

      <div className="flex gap-2 mt-3">
        <button 
          onClick={startNewPetFlow}
          className="px-5 py-2.5 text-sm bg-pink-500 hover:bg-pink-400 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 border-2 border-pink-600"
        >
          🥚 New Pet
        </button>
        
        <button 
          onClick={() => setShowHistory(true)}
          className="px-4 py-2.5 text-sm bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 border-2 border-gray-700"
        >
          📜 History
        </button>

        <button 
          onClick={() => setShowHelp(true)}
          className="px-4 py-2.5 text-sm bg-purple-500 hover:bg-purple-400 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 border-2 border-purple-600"
        >
          ❓ Help
        </button>
      </div>
    </div>
  );
}
