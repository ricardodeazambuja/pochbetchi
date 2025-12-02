import React from 'react';
import { SPECIES } from '../genetics/constants';

const HistoryScreen = ({ history, onClose }) => {
  const formatTime = (ms) => {
    const hours = Math.floor(ms / 1000 / 60 / 60);
    const mins = Math.floor((ms / 1000 / 60) % 60);
    return `${hours}h ${mins}m`;
  };

  const formatDate = (ts) => {
    return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden shadow-2xl border-2 border-gray-300 flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-900 p-4 flex justify-between items-center text-white">
          <h2 className="font-bold text-lg">📜 Hall of Memories</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-100">
          {history.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              <p className="text-4xl mb-2">🕸️</p>
              <p>No memories yet...</p>
            </div>
          ) : (
            history.slice().reverse().map((record, i) => (
              <div key={i} className="bg-white rounded-xl p-3 shadow-sm border border-gray-200 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl border border-gray-200">
                  {record.speciesIcon || '👻'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-800 truncate">{record.name}</h3>
                    <span className="text-[10px] text-gray-400">{formatDate(record.deathDate)}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Lived {formatTime(record.age)} • {record.speciesName}
                  </p>
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5 tracking-wider">
                    DNA: {record.dna}
                  </p>
                  {/* Mini Stats */}
                  <div className="flex gap-1 mt-1.5">
                    <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: `${record.finalStats?.hunger || 0}%` }} title="Hunger"/>
                    </div>
                    <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-400" style={{ width: `${record.finalStats?.happiness || 0}%` }} title="Happiness"/>
                    </div>
                    <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-400" style={{ width: `${record.finalStats?.energy || 0}%` }} title="Energy"/>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryScreen;
