import React, { useState, useEffect } from 'react';
import { Target, Smile, LayoutGrid, Users, Mic, MicOff, Sparkles, Heart } from 'lucide-react';
import { DayData, User } from './types';
import { FOCUS_CATEGORIES } from './constants';
import { SectionCard } from './components/SectionCard';
import { MoodSelector } from './components/MoodSelector';
import { JournalArea } from './components/JournalArea';
import { AuthScreen } from './components/AuthScreen';
import { CalendarStats } from './components/CalendarStats';
import { ProfileSettings } from './components/ProfileSettings';
import { parseVoiceEntry } from './services/geminiService';

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('myspace_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [data, setData] = useState<DayData>(() => {
    const saved = localStorage.getItem('myspace_data');
    return saved ? JSON.parse(saved) : {
      date: new Date().toISOString(), progress: '', focus: [], desires: [], coreMoods: [], specificMoods: [], 
      journal: { text: '', links: [], images: [] }, 
      privacySettings: { progress: 'private', focus: 'friends', desires: 'private', mood: 'friends', journal: 'private' }
    };
  });
  const [activeTab, setActiveTab] = useState('focus');
  const [showProfile, setShowProfile] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [newDesire, setNewDesire] = useState('');

  useEffect(() => { localStorage.setItem('myspace_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('myspace_data', JSON.stringify(data)); }, [data]);

  const handleVoice = async () => {
    setIsListening(true);
    // Simulation
    setTimeout(async () => {
      setIsListening(false);
      const updates = await parseVoiceEntry("I focused on my career today and felt powerful because I finished a big project.");
      setData(prev => ({ ...prev, ...updates }));
    }, 2000);
  };

  const addDesire = (e: React.FormEvent) => {
    e.preventDefault();
    if(newDesire) {
      setData(prev => ({...prev, desires: [...prev.desires, {id: Date.now().toString(), text: newDesire, conquered: false}]}));
      setNewDesire('');
    }
  };

  if (!user) return <AuthScreen onLogin={(phone) => setUser({ phoneNumber: phone, name: 'User', avatar: 'https://picsum.photos/100', closeFriends: [] })} />;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-24 font-sans text-zinc-900">
      <header className="p-4 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-zinc-100">
        <h1 className="font-bold text-lg tracking-tight">MySpace</h1>
        <img src={user.avatar} className="w-8 h-8 rounded-full cursor-pointer bg-zinc-200" onClick={() => setShowProfile(true)} />
      </header>

      {showProfile && <ProfileSettings user={user} onClose={() => setShowProfile(false)} />}

      <main className="p-4 space-y-6 max-w-lg mx-auto">
        {activeTab === 'focus' && (
          <>
            <div className="bg-zinc-900 text-white p-6 rounded-xl relative overflow-hidden shadow-lg shadow-zinc-200">
               <h2 className="font-bold flex gap-2 items-center"><Sparkles size={16} className="text-yellow-300"/> Daily Reflection</h2>
               <p className="text-xs text-zinc-400 mt-1 mb-4">Tap to speak your mind.</p>
               <button onClick={handleVoice} className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                 {isListening ? <><MicOff size={14} className="animate-pulse"/> Listening...</> : <><Mic size={14}/> Tap to Speak</>}
               </button>
            </div>
            
            <SectionCard title="Today's Focus" icon={<Target size={14}/>} privacy={data.privacySettings.focus} onPrivacyChange={l => setData({...data, privacySettings: {...data.privacySettings, focus: l}})}>
              <div className="flex flex-wrap gap-2">
                {FOCUS_CATEGORIES.map(c => (
                  <button key={c} onClick={() => setData(prev => ({...prev, focus: prev.focus.includes(c as any) ? prev.focus.filter(x => x!==c) : [...prev.focus, c as any]}))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${data.focus.includes(c as any) ? 'bg-zinc-800 text-white border-zinc-800' : 'bg-white text-zinc-600 border-zinc-200'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Diary" icon={<LayoutGrid size={14}/>} privacy={data.privacySettings.journal} onPrivacyChange={l => setData({...data, privacySettings: {...data.privacySettings, journal: l}})}>
              <JournalArea entry={data.journal} onChange={j => setData({...data, journal: j})} />
            </SectionCard>
          </>
        )}

        {activeTab === 'mood' && (
          <>
            <SectionCard title="Emotions" icon={<Smile size={14}/>} privacy={data.privacySettings.mood} onPrivacyChange={l => setData({...data, privacySettings: {...data.privacySettings, mood: l}})}>
              <MoodSelector selectedCore={data.coreMoods} selectedSpecific={data.specificMoods} 
                onCoreChange={m => setData({...data, coreMoods: m})} onSpecificChange={m => setData({...data, specificMoods: m})} />
            </SectionCard>
            
            <SectionCard title="Desires" icon={<Heart size={14}/>} privacy={data.privacySettings.desires} onPrivacyChange={l => setData({...data, privacySettings: {...data.privacySettings, desires: l}})}>
              <form onSubmit={addDesire} className="flex gap-2 mb-4">
                <input className="flex-1 border p-2 rounded-lg text-sm" placeholder="What do you desire?" value={newDesire} onChange={e => setNewDesire(e.target.value)} />
                <button className="bg-zinc-900 text-white px-4 rounded-lg">+</button>
              </form>
              <div className="space-y-2">
                {data.desires.map(d => (
                   <div key={d.id} className="flex items-center gap-2">
                     <button onClick={() => setData({...data, desires: data.desires.map(x => x.id===d.id ? {...x, conquered: !x.conquered} : x)})} 
                       className={`w-5 h-5 rounded border flex items-center justify-center ${d.conquered ? 'bg-green-500 border-green-500 text-white' : ''}`}>
                       {d.conquered && <Sparkles size={10}/>}
                     </button>
                     <span className={`text-sm ${d.conquered ? 'line-through text-zinc-400' : ''}`}>{d.text}</span>
                   </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}
        
        {activeTab === 'summary' && <CalendarStats />}
        {activeTab === 'social' && <div className="text-center py-20 text-zinc-400"><Users className="mx-auto mb-2"/> Social Feature Coming Soon</div>}
      </main>

      <nav className="fixed bottom-0 w-full bg-white border-t p-2 pb-6 flex justify-around text-[10px] font-bold text-zinc-400 uppercase tracking-widest z-20">
        {['focus', 'mood', 'summary', 'social'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className={`flex flex-col items-center p-2 gap-1 transition-all ${activeTab === t ? 'text-zinc-900 scale-105' : ''}`}>
            {t === 'focus' && <Target size={20}/>}
            {t === 'mood' && <Smile size={20}/>}
            {t === 'summary' && <LayoutGrid size={20}/>}
            {t === 'social' && <Users size={20}/>}
            <span>{t}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
