import React, { useState } from 'react';
import { MOOD_WHEEL } from '../constants';
import { Check } from 'lucide-react';

interface MoodSelectorProps {
  selectedCore: string[];
  selectedSpecific: string[];
  onCoreChange: (moods: string[]) => void;
  onSpecificChange: (moods: string[]) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedCore, selectedSpecific, onCoreChange, onSpecificChange
}) => {
  const [activeCore, setActiveCore] = useState<string | null>(null);

  const toggleCore = (moodName: string) => {
    if (selectedCore.includes(moodName)) {
      onCoreChange(selectedCore.filter(m => m !== moodName));
    } else if (selectedCore.length < 2) {
      onCoreChange([...selectedCore, moodName]);
      setActiveCore(moodName);
    }
  };

  const toggleSpecific = (subMood: string) => {
    if (selectedSpecific.includes(subMood)) {
      onSpecificChange(selectedSpecific.filter(m => m !== subMood));
    } else if (selectedSpecific.length < 4) {
      onSpecificChange([...selectedSpecific, subMood]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {MOOD_WHEEL.map((mood) => {
          const isSelected = selectedCore.includes(mood.name);
          return (
            <button key={mood.name} onClick={() => toggleCore(mood.name)}
              className={`h-16 rounded-lg font-medium transition-all ${isSelected ? mood.color + ' text-white' : 'bg-zinc-50'}`}>
              {mood.name}
            </button>
          );
        })}
      </div>
      {selectedCore.length > 0 && (
        <div className="space-y-2">
           <div className="flex gap-2 overflow-x-auto pb-2">
             {selectedCore.map(core => (
               <button key={core} onClick={() => setActiveCore(core)} 
                 className={`px-4 py-1 rounded-full text-xs font-bold border ${activeCore === core ? 'bg-zinc-800 text-white' : 'bg-white text-zinc-600'}`}>
                 {core}
               </button>
             ))}
           </div>
           {activeCore && (
             <div className="bg-zinc-50 rounded-xl p-4 grid grid-cols-3 gap-2">
               {MOOD_WHEEL.find(m => m.name === activeCore)?.subMoods.map(sub => (
                  <button key={sub} onClick={() => toggleSpecific(sub)} 
                    className={`px-2 py-2 text-xs rounded border ${selectedSpecific.includes(sub) ? 'bg-white border-zinc-400 font-bold' : 'border-transparent'}`}>
                    {sub}
                  </button>
               ))}
             </div>
           )}
        </div>
      )}
    </div>
  );
};
