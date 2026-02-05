
import React, { useState, useEffect } from 'react';
import { Mission, MissionStatus, User } from './types';
import Dashboard from './components/Dashboard';
import MissionList from './components/MissionList';
import EcoAssistant from './components/EcoAssistant';
import Leaderboard from './components/Leaderboard';
import { generateMissions } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'missions' | 'ai' | 'ranking'>('dashboard');
  const [user, setUser] = useState<User>({
    name: "Pahlawan Cilik",
    points: 150,
    level: 2,
    completedMissions: [],
    streak: 3
  });

  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialMissions = async () => {
      try {
        const rawMissions = await generateMissions();
        setMissions(rawMissions.map((m: any) => ({ ...m, status: MissionStatus.AVAILABLE })));
      } catch (error) {
        console.error("Failed to fetch missions", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialMissions();
  }, []);

  const handleCompleteMission = (missionId: string) => {
    const mission = missions.find(m => m.id === missionId);
    if (!mission) return;

    setMissions(prev => prev.map(m => 
      m.id === missionId ? { ...m, status: MissionStatus.COMPLETED } : m
    ));

    setUser(prev => ({
      ...prev,
      points: prev.points + mission.points,
      completedMissions: [...prev.completedMissions, missionId],
      level: Math.floor((prev.points + mission.points) / 500) + 1
    }));
  };

  return (
    <div className="min-h-screen pb-24 bg-emerald-50 text-slate-900">
      {/* Top Header */}
      <header className="bg-white border-b sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            🌱
          </div>
          <h1 className="text-xl font-bold tracking-tight text-emerald-800">EcoHero</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <span>⭐</span> {user.points} pts
          </div>
          <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-emerald-500 overflow-hidden">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard user={user} missions={missions} />}
        {activeTab === 'missions' && <MissionList missions={missions} onComplete={handleCompleteMission} loading={loading} />}
        {activeTab === 'ai' && <EcoAssistant />}
        {activeTab === 'ranking' && <Leaderboard />}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 px-6 py-3 shadow-lg z-40">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <NavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
            icon="🏠" 
            label="Beranda" 
          />
          <NavButton 
            active={activeTab === 'missions'} 
            onClick={() => setActiveTab('missions')} 
            icon="🎯" 
            label="Misi" 
          />
          <NavButton 
            active={activeTab === 'ai'} 
            onClick={() => setActiveTab('ai')} 
            icon="🤖" 
            label="EcoBot" 
          />
          <NavButton 
            active={activeTab === 'ranking'} 
            onClick={() => setActiveTab('ranking')} 
            icon="🏆" 
            label="Ranking" 
          />
        </div>
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: string; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-emerald-600 scale-110' : 'text-slate-400'}`}
  >
    <span className="text-2xl">{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    {active && <div className="w-1 h-1 bg-emerald-600 rounded-full"></div>}
  </button>
);

export default App;
