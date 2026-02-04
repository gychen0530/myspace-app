import React from 'react';
import { X } from 'lucide-react';
export const ProfileSettings: React.FC<any> = ({ onClose, user }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6">
    <div className="bg-white p-6 rounded-xl w-full max-w-sm">
      <div className="flex justify-between mb-4">
        <h2 className="font-bold">Profile</h2>
        <button onClick={onClose}><X size={20}/></button>
      </div>
      <div className="text-center">
        <img src={user.avatar} className="w-20 h-20 rounded-full mx-auto mb-4 bg-zinc-100"/>
        <h3 className="font-bold">{user.name}</h3>
      </div>
    </div>
  </div>
);
