
import React from 'react';
import { Mission, MissionStatus } from '../types';

interface MissionListProps {
  missions: Mission[];
  onComplete: (id: string) => void;
  loading: boolean;
}

const MissionList: React.FC<MissionListProps> = ({ missions, onComplete, loading }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-50 animate-pulse flex gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-xl"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-100 rounded w-1/3"></div>
              <div className="h-3 bg-slate-100 rounded w-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-12">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Misi Hari Ini</h2>
          <p className="text-slate-500 text-sm">Selesaikan misi untuk mendapatkan poin!</p>
        </div>
        <span className="text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1 rounded-full">
          {missions.filter(m => m.status === MissionStatus.COMPLETED).length} / {missions.length} Selesai
        </span>
      </div>

      {missions.map((mission) => (
        <div 
          key={mission.id}
          className={`bg-white p-5 rounded-2xl shadow-sm border border-emerald-50 flex gap-4 transition-all ${
            mission.status === MissionStatus.COMPLETED ? 'opacity-60 grayscale' : 'hover:border-emerald-200 hover:shadow-md'
          }`}
        >
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl">
            {mission.icon}
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md mb-1 inline-block ${
                  mission.category === 'Waste' ? 'bg-orange-100 text-orange-600' :
                  mission.category === 'Water' ? 'bg-blue-100 text-blue-600' :
                  mission.category === 'Plants' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {mission.category}
                </span>
                <h3 className="font-bold text-slate-800">{mission.title}</h3>
              </div>
              <div className="text-emerald-600 font-bold text-sm">+{mission.points} pts</div>
            </div>
            <p className="text-slate-500 text-sm mt-1 leading-snug">{mission.description}</p>
            
            <div className="mt-4 flex justify-end">
              {mission.status === MissionStatus.COMPLETED ? (
                <button disabled className="bg-slate-100 text-slate-400 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                  <span>✅</span> Berhasil
                </button>
              ) : (
                <button 
                  onClick={() => onComplete(mission.id)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-emerald-100 transition-all active:scale-95"
                >
                  Selesaikan Misi
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      {missions.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <div className="text-5xl mb-4">😴</div>
          <h3 className="text-lg font-bold text-slate-700">Tidak ada misi tersedia</h3>
          <p className="text-slate-500">Kembalilah besok untuk tantangan baru!</p>
        </div>
      )}
    </div>
  );
};

export default MissionList;
