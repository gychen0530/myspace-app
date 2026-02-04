import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const AuthScreen: React.FC<{ onLogin: (ph: string) => void }> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
      <div className="w-full max-w-sm space-y-6 p-6">
        <div className="text-center mb-8">
           <div className="inline-flex p-4 bg-zinc-900 text-white rounded-2xl mb-4"><Sparkles /></div>
           <h1 className="text-2xl font-bold">MySpace</h1>
        </div>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone Number" className="w-full p-4 border rounded-xl" />
        <button onClick={() => onLogin(phone)} className="w-full bg-zinc-900 text-white p-4 rounded-xl font-bold">Start Journey</button>
      </div>
    </div>
  );
};
