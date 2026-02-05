
import React from 'react';

const RANKINGS = [
  { name: 'Aldi Ramadhan', points: 1250, level: 5, avatar: '1' },
  { name: 'Siti Aminah', points: 1100, level: 4, avatar: '2' },
  { name: 'Budi Santoso', points: 950, level: 4, avatar: '3' },
  { name: 'Anda (Pahlawan Cilik)', points: 150, level: 2, avatar: '4', isMe: true },
  { name: 'Dinda Permata', points: 800, level: 3, avatar: '5' },
  { name: 'Eko Wijaya', points: 750, level: 3, avatar: '6' },
];

const Leaderboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Peringkat Pahlawan</h2>
        <p className="text-slate-500 text-sm">Lihat siapa yang paling giat menjaga bumi!</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-emerald-50 overflow-hidden">
        {RANKINGS.sort((a, b) => b.points - a.points).map((player, idx) => (
          <div 
            key={idx}
            className={`flex items-center gap-4 p-4 border-b border-slate-50 last:border-0 transition-colors ${
              player.isMe ? 'bg-emerald-50/50' : 'hover:bg-slate-50'
            }`}
          >
            <div className="w-8 text-center font-bold text-slate-400">
              {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
            </div>
            <div className="w-12 h-12 bg-slate-100 rounded-full border-2 border-emerald-100 overflow-hidden">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${player.name}`} alt="avatar" />
            </div>
            <div className="flex-1">
              <h4 className={`font-bold text-sm ${player.isMe ? 'text-emerald-700' : 'text-slate-700'}`}>
                {player.name}
                {player.isMe && <span className="ml-2 text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase">Kamu</span>}
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Level {player.level}</p>
            </div>
            <div className="text-right">
              <p className="text-emerald-600 font-bold text-sm">{player.points}</p>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">PTS</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 p-6 rounded-3xl border border-yellow-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-yellow-200 text-white">🏆</div>
        <div>
          <h4 className="font-bold text-yellow-800 text-sm">Target Minggu Ini</h4>
          <p className="text-yellow-700 text-xs mt-0.5">Dapatkan 300 poin lagi untuk naik ke peringkat 10 besar!</p>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
