
import React from 'react';
import { User, Mission, MissionStatus } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Sen', pts: 20 },
  { name: 'Sel', pts: 45 },
  { name: 'Rab', pts: 30 },
  { name: 'Kam', pts: 80 },
  { name: 'Jum', pts: 55 },
  { name: 'Sab', pts: 90 },
  { name: 'Min', pts: 120 },
];

const Dashboard: React.FC<{ user: User; missions: Mission[] }> = ({ user, missions }) => {
  const completedCount = missions.filter(m => m.status === MissionStatus.COMPLETED).length;
  const progressPercent = (user.points % 500) / 5;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-xl shadow-emerald-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-emerald-100 text-sm font-medium">Selamat datang kembali,</p>
            <h2 className="text-2xl font-bold">{user.name}! 👋</h2>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <span className="font-bold">{user.streak} Hari</span>
          </div>
        </div>
        
        <div className="mt-8">
          <div className="flex justify-between text-sm mb-2 font-semibold">
            <span>Level {user.level}</span>
            <span>{user.points % 500} / 500 XP</span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-400 transition-all duration-1000" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-50">
          <p className="text-slate-500 text-xs font-bold uppercase mb-1">Misi Selesai</p>
          <p className="text-2xl font-bold text-slate-800">{completedCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-50">
          <p className="text-slate-500 text-xs font-bold uppercase mb-1">Total Poin</p>
          <p className="text-2xl font-bold text-emerald-600">{user.points}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-50">
        <h3 className="text-lg font-bold mb-4 text-slate-800">Aktivitas Mingguan</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
              />
              <Line 
                type="monotone" 
                dataKey="pts" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#10b981' }} 
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-emerald-100 p-5 rounded-3xl border-2 border-dashed border-emerald-200 flex items-center gap-4">
        <div className="text-3xl">💡</div>
        <div>
          <h4 className="font-bold text-emerald-800 text-sm">Tips Hari Ini</h4>
          <p className="text-emerald-700 text-xs leading-relaxed">
            Tahukah kamu? Mematikan lampu saat keluar ruangan bisa menghemat energi setara dengan menanam 1 pohon kecil!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
