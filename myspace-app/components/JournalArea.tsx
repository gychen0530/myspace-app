import React, { useRef } from 'react';
import { JournalEntry } from '../types';
import { Image as ImageIcon, Link as LinkIcon, X } from 'lucide-react';

export const JournalArea: React.FC<{ entry: JournalEntry; onChange: (e: JournalEntry) => void }> = ({ entry, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      onChange({ ...entry, images: [...entry.images, url] });
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
        placeholder="Write your thoughts..."
        value={entry.text}
        onChange={(e) => onChange({ ...entry, text: e.target.value })}
      />
      <div className="flex gap-2">
        <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm"><ImageIcon size={16}/> Photo</button>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFile} />
      </div>
      <div className="flex gap-2 overflow-x-auto">
        {entry.images.map((img, i) => (
          <img key={i} src={img} className="h-20 w-20 object-cover rounded-lg" />
        ))}
      </div>
    </div>
  );
};
