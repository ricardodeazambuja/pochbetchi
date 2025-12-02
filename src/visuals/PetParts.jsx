import React from 'react';

/**
 * Pet Visual Assets Registry - REFINED STYLE
 * Inspired by hand-drawn doodles with bolder lines and quirkier shapes.
 */

// Helper for standard strokes - BOLDER LINES
const strokeProps = (width = 3, color = "#000") => ({
  stroke: color,
  strokeWidth: width,
  strokeLinecap: "round",
  strokeLinejoin: "round"
});

// ============================================
// BODY SHAPES (Inspired by Tamagotchi/Doodle characters)
// ============================================
export const BODIES = {
  // The Classic Blob (Amoeba-like, squiggly)
  blob: (s, color) => (
    <path 
      d="M 40,20 Q 60,10 75,25 Q 90,40 85,60 Q 80,85 55,85 Q 30,85 20,65 Q 10,45 25,30 Q 30,25 40,20"
      fill={color} 
      {...strokeProps()} 
      transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
    />
  ),
  
  // The Tall Bean (Literal Jelly Bean Shape)
  bean: (s, color) => (
    <path 
      d="M 30,70 Q 15,60 25,40 Q 35,15 60,25 Q 85,35 75,65 Q 65,85 45,80 Q 35,78 30,70"
      fill={color} 
      {...strokeProps()} 
      transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
    />
  ),
  
  // The Mametchi (Round head, small body implied)
  bunny: (s, color, secondary) => (
    <>
      {/* Left Ear */}
      <ellipse cx="35" cy="25" rx="8" ry="20" fill={color} {...strokeProps()} transform="rotate(-15 35 25)"/>
      {/* Right Ear */}
      <ellipse cx="65" cy="25" rx="8" ry="20" fill={color} {...strokeProps()} transform="rotate(15 65 25)"/>
      {/* Body */}
      <circle cx="50" cy="55" r={28*s} fill={color} {...strokeProps()} />
    </>
  ),
  
  // The Round One / Sumo
  bear: (s, color, secondary) => (
    <>
      {/* Ears */}
      <circle cx="22" cy="30" r={10*s} fill={color} {...strokeProps()} />
      <circle cx="78" cy="30" r={10*s} fill={color} {...strokeProps()} />
      {/* Inner Ears */}
      <circle cx="22" cy="30" r={5*s} fill={secondary} opacity="0.6" />
      <circle cx="78" cy="30" r={5*s} fill={secondary} opacity="0.6" />
      {/* Body */}
      <rect x="20" y="25" width="60" height="55" rx="25" ry="25" fill={color} {...strokeProps()} />
    </>
  ),
  
  // The Round Bird (with tail)
  bird: (s, color, secondary) => (
    <g transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}>
      <path 
        d="M 45,15 Q 75,15 80,45 L 95,40 L 85,65 Q 75,85 50,85 Q 20,85 15,55 Q 10,25 45,15 Z"
        fill={color} 
        {...strokeProps()} 
      />
      {/* Small Wing Detail */}
      <path d="M 25,50 Q 15,60 25,70" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
    </g>
  ),
  
  // The Alien (Antenna)
  alien: (s, color, secondary) => (
    <>
      <line x1="50" y1="20" x2="50" y2="5" {...strokeProps(3)}/>
      <circle cx="50" cy="5" r="4" fill={secondary} {...strokeProps(2)}/>
      <path 
        d="M 25,80 Q 15,50 50,20 Q 85,50 75,80 Z"
        fill={color} 
        {...strokeProps()} 
        transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
      />
    </>
  ),
  
  // The Jellyfish (Dome + Tentacles)
  jelly: (s, color, secondary) => (
    <>
      {/* Tentacles */}
      <path d="M 25,55 Q 20,75 25,90" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 50,55 Q 55,75 50,90" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 75,55 Q 80,75 75,90" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Dome Body */}
      <path 
        d="M 15,55 Q 15,15 50,15 Q 85,15 85,55 Q 75,65 65,55 Q 55,65 50,55 Q 45,65 35,55 Q 25,65 15,55" 
        fill={color} 
        {...strokeProps()} 
        transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
      />
    </>
  ),
  
  // The Flower Pot Head
  star: (s, color) => (
    <path 
      d="M 50,10 L 63,35 L 90,38 L 70,58 L 75,85 L 50,72 L 25,85 L 30,58 L 10,38 L 37,35 Z" 
      fill={color} 
      {...strokeProps()} 
      strokeLinejoin="round"
      transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
    />
  ),
  
  // The Pointy Ears (Cat)
  cat: (s, color) => (
    <path 
      d="M 20,40 L 20,15 L 40,30 H 60 L 80,15 L 80,40 Q 85,50 85,60 Q 85,85 50,85 Q 15,85 15,60 Q 15,50 20,40"
      fill={color} 
      {...strokeProps()} 
      transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
    />
  ),
  
  // The Ghost
  ghost: (s, color) => (
    <path 
      d={`M 20,80 Q 25,70 35,80 Q 45,90 50,80 Q 55,70 65,80 Q 75,90 80,80 Q 85,50 85,40 Q 85,10 50,10 Q 15,10 15,40 Q 15,50 20,80 Z`}
      fill={color} 
      {...strokeProps()} 
      transform={`scale(${s}) translate(${(1-s)*50}, ${(1-s)*50})`}
    />
  ),
};

// ============================================
// EYE STYLES - BIGGER & BOLDER
// ============================================
export const EYES = [
  // 0: Big Black Dots (Classic)
  (y) => ( 
    <>
      <circle cx="35" cy={y} r="6" fill="#000"/>
      <circle cx="65" cy={y} r="6" fill="#000"/>
    </>
  ),
  // 1: Huge Anime Eyes (Shiny)
  (y) => ( 
    <>
      <circle cx="35" cy={y} r="10" fill="#000"/>
      <circle cx="65" cy={y} r="10" fill="#000"/>
      <circle cx="30" cy={y-4} r="3" fill="white"/>
      <circle cx="60" cy={y-4} r="3" fill="white"/>
    </>
  ),
  // 2: Wide Apart Small
  (y) => ( 
    <>
      <circle cx="25" cy={y} r="4" fill="#000"/>
      <circle cx="75" cy={y} r="4" fill="#000"/>
    </>
  ),
  // 3: Lazy/Unimpressed (Line)
  (y) => ( 
    <>
      <line x1="25" y1={y} x2="45" y2={y} {...strokeProps(3)}/>
      <line x1="55" y1={y} x2="75" y2={y} {...strokeProps(3)}/>
    </>
  ),
  // 4: Circles with Pupils
  (y) => ( 
    <>
      <circle cx="35" cy={y} r="8" fill="#FFF" {...strokeProps(2)}/>
      <circle cx="65" cy={y} r="8" fill="#FFF" {...strokeProps(2)}/>
      <circle cx="35" cy={y} r="2" fill="#000"/>
      <circle cx="65" cy={y} r="2" fill="#000"/>
    </>
  ),
  // 5: Vertical Ovals
  (y) => ( 
    <>
      <ellipse cx="35" cy={y} rx="4" ry="8" fill="#000"/>
      <ellipse cx="65" cy={y} rx="4" ry="8" fill="#000"/>
    </>
  ),
  // 6: Wide Eyes (Stare)
  (y) => ( 
    <>
      <circle cx="32" cy={y} r="5" fill="#FFF" stroke="#000" strokeWidth="2"/>
      <circle cx="32" cy={y} r="1" fill="#000"/>
      <circle cx="68" cy={y} r="5" fill="#FFF" stroke="#000" strokeWidth="2"/>
      <circle cx="68" cy={y} r="1" fill="#000"/>
    </>
  ),
  // 7: Angry / Determined
  (y) => ( 
    <>
      <path d={`M 25,${y-5} L 45,${y+2}`} stroke="#000" strokeWidth="3" strokeLinecap="round"/>
      <path d={`M 75,${y-5} L 55,${y+2}`} stroke="#000" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="35" cy={y+2} r="3" fill="#000"/>
      <circle cx="65" cy={y+2} r="3" fill="#000"/>
    </>
  )
];

export const SPECIAL_EYES = {
  dead: (y) => (
    <>
      <line x1="30" y1={y-5} x2="40" y2={y+5} stroke="#000" strokeWidth="3"/>
      <line x1="40" y1={y-5} x2="30" y2={y+5} stroke="#000" strokeWidth="3"/>
      <line x1="60" y1={y-5} x2="70" y2={y+5} stroke="#000" strokeWidth="3"/>
      <line x1="70" y1={y-5} x2="60" y2={y+5} stroke="#000" strokeWidth="3"/>
    </>
  ),
  sleeping: (y) => (
    <>
      <line x1="30" y1={y} x2="40" y2={y} stroke="#000" strokeWidth="3"/>
      <line x1="60" y1={y} x2="70" y2={y} stroke="#000" strokeWidth="3"/>
    </>
  ),
  happy: (y) => (
    <>
      <path d={`M 30,${y} Q 35,${y-8} 40,${y}`} fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
      <path d={`M 60,${y} Q 65,${y-8} 70,${y}`} fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
    </>
  ),
  sad: (y) => (
    <>
      <circle cx="35" cy={y+2} r="4" fill="#000"/>
      <circle cx="65" cy={y+2} r="4" fill="#000"/>
      <path d={`M 30,${y-5} Q 35,${y-2} 40,${y-5}`} stroke="#000" strokeWidth="2" fill="none"/>
      <path d={`M 60,${y-5} Q 65,${y-2} 70,${y-5}`} stroke="#000" strokeWidth="2" fill="none"/>
    </>
  )
};

// ============================================
// MOUTH STYLES - DUCK LIPS & MORE
// ============================================
export const MOUTHS = [
  (y) => <path d={`M 45,${y+2} Q 50,${y+8} 55,${y+2}`} stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>, // 0: Simple smile
  (y) => <line x1="45" y1={y+5} x2="55" y2={y+5} stroke="#000" strokeWidth="3" strokeLinecap="round"/>, // 1: Neutral line
  (y) => <circle cx="50" cy={y+5} r="3" fill="#000"/>, // 2: 'o' mouth
  // 3: The Duck Beak (Kuchipatchi style)
  (y) => (
    <g transform={`translate(0, ${y-5})`}>
      <ellipse cx="50" cy="10" rx="12" ry="8" fill="#FFD700" stroke="#000" strokeWidth="2"/>
      <line x1="40" y1="10" x2="60" y2="10" stroke="#000" strokeWidth="2"/>
    </g>
  ),
  // 4: The :3 Mouth
  (y) => (
    <path d={`M 42,${y+2} Q 46,${y+6} 50,${y+2} Q 54,${y+6} 58,${y+2}`} stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  ),
  // 5: Open Happy
  (y) => ( 
    <path d={`M 42,${y} Q 50,${y+15} 58,${y} Z`} fill="#FF6B6B" stroke="#000" strokeWidth="2"/>
  ),
];

export const SPECIAL_MOUTHS = {
  dead: (y) => <path d={`M 40,${y+8} Q 50,${y} 60,${y+8}`} stroke="#000" strokeWidth="3" fill="none"/>,
  eating: (y) => <ellipse cx="50" cy={y+5} rx="10" ry="8" fill="#FF6B6B" stroke="#000" strokeWidth="2"/>,
  happy: (y) => <path d={`M 40,${y} Q 50,${y+15} 60,${y} Z`} fill="#FF6B6B" stroke="#000" strokeWidth="2"/>,
  sad: (y) => <path d={`M 42,${y+8} Q 50,${y} 58,${y+8}`} stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>,
  sleeping: (y) => <circle cx="50" cy={y+5} r="2" fill="#000"/>,
};

// ============================================
// ACCESSORIES
// ============================================
export const ACCESSORIES = [
  null,
  () => <text x="40" y="15" fontSize="24">👑</text>,
  () => <text x="65" y="25" fontSize="20">🎀</text>,
  () => ( // Propeller Hat
    <g>
      <path d="M 40,15 L 60,15 L 50,5 Z" fill="red" stroke="#000" strokeWidth="2"/>
      <path d="M 35,15 Q 50,5 65,15" fill="none" stroke="#000" strokeWidth="2"/>
    </g>
  ),
  () => ( // Glasses
    <>
      <circle cx="35" cy="50" r="12" stroke="#000" fill="none" strokeWidth="2"/>
      <circle cx="65" cy="50" r="12" stroke="#000" fill="none" strokeWidth="2"/>
      <line x1="47" y1="50" x2="53" y2="50" stroke="#000" strokeWidth="2"/>
    </>
  ),
  () => <text x="0" y="30" fontSize="20">✨</text>,
  () => ( // Flower Stem
    <>
      <line x1="50" y1="20" x2="50" y2="5" stroke="#006400" strokeWidth="3"/>
      <circle cx="50" cy="5" r="5" fill="pink" stroke="#000" strokeWidth="2"/>
    </>
  ),
  () => <ellipse cx="50" cy="10" rx="15" ry="5" stroke="#FFD700" fill="none" strokeWidth="2"/> // Halo
];