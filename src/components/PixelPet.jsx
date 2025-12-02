import React, { useMemo } from 'react';
import { BODIES, EYES, SPECIAL_EYES, MOUTHS, SPECIAL_MOUTHS, ACCESSORIES } from '../visuals/PetParts';
import { SPECIES, BODY_COLORS } from '../genetics/constants';
import { generatePetTraits } from '../genetics/dna';
import { getGrowthStage } from '../engine/gameLogic'; // We'll need to create this file or export it from somewhere

// PixelPet Component
const PixelPet = ({ mood, isSleeping, currentAnim, dna, gameAgeMs }) => {
  const traits = useMemo(() => generatePetTraits(dna), [dna]);
  const stage = getGrowthStage(gameAgeMs);
  const features = stage.features;
  const { physical } = traits;
  
  const CRITICAL_MOODS = ['exhausted', 'sick', 'dying', 'starving'];

  let expression = mood;
  if (mood === 'dead') expression = 'dead';
  else if (currentAnim) {
    if (CRITICAL_MOODS.includes(mood) && ['playing', 'gaming', 'dancing'].includes(currentAnim)) {
      expression = mood;
    } else {
      expression = currentAnim;
    }
  }
  else if (isSleeping) expression = 'sleeping';

  const bodyColor = mood === 'dead' ? '#888888' : BODY_COLORS[physical.bodyColor];
  const secondaryColor = BODY_COLORS[physical.secondaryColor];
  const species = SPECIES[physical.species];
  const scale = physical.bodyScale;
  
  const getAnimClass = () => {
    if (mood === 'dead') return '';
    if (stage.key === 'egg') return 'animate-pulse';
    switch (currentAnim) {
      case 'eating': case 'playing': return 'animate-bounce';
      case 'gaming': case 'bathing': case 'healing': return 'animate-pulse';
      case 'dancing': return '';
      default: return isSleeping ? 'animate-pulse' : '';
    }
  };

  // Render Body
  const renderBody = () => {
    if (!features.includes('body')) return null;
    const BodyComponent = BODIES[species];
    return BodyComponent ? BodyComponent(scale, bodyColor, secondaryColor) : BODIES.blob(scale, bodyColor);
  };

  // Render Eyes
  const renderEyes = () => {
    if (!features.includes('eyes')) return null;
    const yOff = physical.faceOffsetY * 3;
    const y = (species === 'jelly' ? 42 : species === 'star' ? 45 : species === 'bird' ? 45 : 50) + yOff;
    
    if (expression === 'dead') return SPECIAL_EYES.dead(y);
    if (expression === 'sleeping') return SPECIAL_EYES.sleeping(y);
    if (['happy', 'playing', 'dancing', 'eating', 'bathing'].includes(expression)) return SPECIAL_EYES.happy(y);
    if (['sad', 'starving', 'sick', 'dying', 'exhausted'].includes(expression)) return SPECIAL_EYES.sad(y);
    
    const EyeComponent = EYES[physical.eyeStyle] || EYES[0];
    return EyeComponent(y);
  };

  // Render Mouth
  const renderMouth = () => {
    if (!features.includes('mouth')) return null;
    if (species === 'bird') return null; // Birds have beaks
    const yBase = (species === 'jelly' ? 52 : species === 'star' ? 55 : 62) + physical.faceOffsetY * 3;
    
    if (SPECIAL_MOUTHS[expression]) return SPECIAL_MOUTHS[expression](yBase);
    if (['happy', 'playing', 'dancing'].includes(expression)) return SPECIAL_MOUTHS.happy(yBase);
    if (['sad', 'starving', 'dying'].includes(expression)) return SPECIAL_MOUTHS.sad(yBase);
    
    const MouthComponent = MOUTHS[physical.mouthStyle] || MOUTHS[0];
    return MouthComponent(yBase);
  };

  // Render Blush
  const renderBlush = () => {
    if (!features.includes('blush') || !physical.hasBlush) return null;
    if (['dead', 'dying', 'sick'].includes(expression)) return null;
    const y = (species === 'jelly' ? 48 : species === 'star' ? 52 : species === 'bird' ? 48 : 55) + physical.faceOffsetY * 3;
    return <>
      <ellipse cx="28" cy={y} rx="6" ry="4" fill="#FFB6C1" opacity="0.7"/>
      <ellipse cx="72" cy={y} rx="6" ry="4" fill="#FFB6C1" opacity="0.7"/>
    </>;
  };

  // Render Limbs
  const renderLimbs = () => {
    if (!features.includes('limbs')) return null;
    if (['jelly', 'ghost', 'star', 'bird'].includes(species)) return null;
    
    const arms = [];
    const legs = [];
    
    if (physical.armStyle > 0) {
        // Simplified limb logic for brevity, can expand in PetParts if needed
        const color = bodyColor;
        if (physical.armStyle === 1) {
           arms.push(<ellipse key="al" cx="22" cy="55" rx="8" ry="6" fill={color} stroke="#222" strokeWidth="2"/>);
           arms.push(<ellipse key="ar" cx="78" cy="55" rx="8" ry="6" fill={color} stroke="#222" strokeWidth="2"/>);
        } else if (physical.armStyle === 2) {
           arms.push(<circle key="al" cx="20" cy="55" r="7" fill={color} stroke="#222" strokeWidth="2"/>);
           arms.push(<circle key="ar" cx="80" cy="55" r="7" fill={color} stroke="#222" strokeWidth="2"/>);
        } else {
           arms.push(<ellipse key="al" cx="18" cy="48" rx="6" ry="8" fill={color} stroke="#222" strokeWidth="2" transform="rotate(-20 18 48)"/>);
           arms.push(<ellipse key="ar" cx="82" cy="48" rx="6" ry="8" fill={color} stroke="#222" strokeWidth="2" transform="rotate(20 82 48)"/>);
        }
    }
    
    if (physical.legStyle > 0) {
        const color = bodyColor;
        if (physical.legStyle === 1) {
            legs.push(<ellipse key="ll" cx="40" cy="82" rx="7" ry="5" fill={color} stroke="#222" strokeWidth="2"/>);
            legs.push(<ellipse key="lr" cx="60" cy="82" rx="7" ry="5" fill={color} stroke="#222" strokeWidth="2"/>);
        } else if (physical.legStyle === 2) {
            legs.push(<circle key="ll" cx="38" cy="82" r="6" fill={color} stroke="#222" strokeWidth="2"/>);
            legs.push(<circle key="lr" cx="62" cy="82" r="6" fill={color} stroke="#222" strokeWidth="2"/>);
        } else {
            legs.push(<ellipse key="ll" cx="38" cy="85" rx="5" ry="8" fill={color} stroke="#222" strokeWidth="2"/>);
            legs.push(<ellipse key="lr" cx="62" cy="85" rx="5" ry="8" fill={color} stroke="#222" strokeWidth="2"/>);
        }
    }
    
    return [...arms, ...legs];
  };

  // Render Pattern
  const renderPattern = () => {
    if (!features.includes('pattern')) return null;
    
    if (physical.hasSpots) {
      return <>
        <circle cx="35" cy="60" r="4" fill={secondaryColor} opacity="0.6"/>
        <circle cx="55" cy="45" r="3" fill={secondaryColor} opacity="0.6"/>
        <circle cx="62" cy="65" r="5" fill={secondaryColor} opacity="0.6"/>
      </>;
    }
    
    if (physical.hasStripes) {
      return <>
        <path d="M35,45 Q50,42 65,45" stroke={secondaryColor} strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round"/>
        <path d="M32,55 Q50,52 68,55" stroke={secondaryColor} strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round"/>
        <path d="M35,65 Q50,62 65,65" stroke={secondaryColor} strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round"/>
      </>;
    }
    
    return null;
  };

  // Render Accessory
  const renderAccessory = () => {
    if (!features.includes('accessory') || physical.accessory === 0) return null;
    const AccessoryComponent = ACCESSORIES[physical.accessory];
    return AccessoryComponent ? AccessoryComponent() : null;
  };

  // Render Effects
  const renderEffects = () => {
    const effects = [];
    
    if (expression === 'dead') {
      effects.push(<ellipse key="halo" cx="50" cy="12" rx="15" ry="6" stroke="#FFD700" fill="none" strokeWidth="2"/>);
    }
    if (expression === 'sleeping') {
      effects.push(
        <text key="z1" x="72" y="30" fontSize="14" fill="#666">z</text>,
        <text key="z2" x="80" y="20" fontSize="12" fill="#888">z</text>,
        <text key="z3" x="86" y="12" fontSize="10" fill="#aaa">z</text>
      );
    }
    if (['happy', 'playing', 'dancing'].includes(expression)) {
      effects.push(
        <text key="s1" x="8" y="25" fontSize="12" fill="#FFD700">✦</text>,
        <text key="s2" x="82" y="30" fontSize="10" fill="#FFD700">✦</text>
      );
    }
    if (expression === 'dancing') {
      effects.push(<text key="note" x="5" y="50" fontSize="14">🎵</text>);
    }
    if (expression === 'starving') {
      effects.push(<text key="thought" x="70" y="20" fontSize="12">💭🍖</text>);
    }
    if (['dying', 'sick'].includes(expression)) {
      effects.push(
        <path key="sw1" d="M15,35 Q18,45 15,55" stroke="#87CEEB" strokeWidth="4" fill="none" strokeLinecap="round"/>,
        <path key="sw2" d="M85,30 Q88,40 85,50" stroke="#87CEEB" strokeWidth="4" fill="none" strokeLinecap="round"/>
      );
    }
    if (expression === 'healing') {
      effects.push(
        <text key="p1" x="12" y="35" fontSize="16" fill="#90EE90">+</text>,
        <text key="p2" x="78" y="30" fontSize="14" fill="#90EE90">+</text>
      );
    }
    if (expression === 'bathing') {
      effects.push(
        <circle key="b1" cx="15" cy="45" r="6" fill="#87CEEB" opacity="0.6"/>,
        <circle key="b2" cx="85" cy="40" r="5" fill="#87CEEB" opacity="0.6"/>,
        <circle key="b3" cx="20" cy="60" r="4" fill="#87CEEB" opacity="0.6"/>,
        <text key="sparkle" x="75" y="65" fontSize="10">✨</text>
      );
    }
    
    return effects;
  };

  // Egg Stage
  if (stage.key === 'egg') {
    return (
      <div className={`relative ${getAnimClass()}`}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <ellipse cx="50" cy="55" rx="25" ry="32" fill={bodyColor} stroke="#222" strokeWidth="2.5"/>
          <ellipse cx="50" cy="55" rx="18" ry="25" fill="white" opacity="0.2"/>
          {/* Cracks */}
          <path d="M38,45 L42,52 L36,58" stroke="#222" strokeWidth="1.5" fill="none"/>
          <path d="M62,48 L58,55 L64,60" stroke="#222" strokeWidth="1.5" fill="none"/>
          {/* Sparkle */}
          <text x="70" y="30" fontSize="16" className="animate-ping">✨</text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative ${getAnimClass()}`}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        {renderLimbs()}
        {renderBody()}
        {renderPattern()}
        {renderBlush()}
        {renderEyes()}
        {renderMouth()}
        {renderAccessory()}
        {renderEffects()}
      </svg>
      {isSleeping && mood !== 'dead' && !currentAnim && (
        <div className="absolute -top-1 -right-1 text-xl animate-bounce">💤</div>
      )}
    </div>
  );
};

export default PixelPet;
