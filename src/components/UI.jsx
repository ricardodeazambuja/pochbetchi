import React from 'react';

export const StatBar = ({ value, color, icon }) => (
  <div className="flex items-center gap-2 w-full">
    <span className="text-lg w-6">{icon}</span>
    <div className="flex-1 h-4 bg-gray-700 rounded-full overflow-hidden border border-gray-600">
      <div className="h-full transition-all duration-300 rounded-full" style={{ width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: value > 50 ? color : value > 25 ? '#FFA500' : '#FF4444' }}/>
    </div>
    <span className="text-xs font-mono w-8 text-right text-gray-300">{Math.round(value)}</span>
  </div>
);

export const ActionButton = ({ action, actionKey, onAction, cooldown, disabled, isActive }) => (
  <button onClick={() => onAction(actionKey)} disabled={disabled || cooldown > 0}
    className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl text-lg transition-all active:scale-95 ${
      disabled || cooldown > 0 ? 'bg-gray-700 opacity-50 cursor-not-allowed' : isActive ? 'bg-blue-400 ring-2 ring-blue-300 shadow-lg' :
      action.type === 'food' ? 'bg-green-600 hover:bg-green-500 shadow-lg shadow-green-900/50' :
      action.type === 'play' ? 'bg-pink-600 hover:bg-pink-500 shadow-lg shadow-pink-900/50' : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/50'
    }`} title={action.label}>
    <span>{action.icon}</span>
    {cooldown > 0 && <span className="text-[9px] text-gray-300">{Math.ceil(cooldown / 1000)}s</span>}
  </button>
);

export const TraitBar = ({ label, value, color }) => (
  <div className="flex items-center gap-1 text-xs">
    <span className="w-16 text-gray-400">{label}</span>
    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }}/>
    </div>
    <span className="w-6 text-right text-gray-500">{value}</span>
  </div>
);
