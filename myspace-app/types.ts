export type PrivacyLevel = 'private' | 'close_friends' | 'friends' | 'public';

export type FocusCategory = 
  | 'Relationship' 
  | 'Academics' 
  | 'Career' 
  | 'Self-Awareness' 
  | 'Home' 
  | 'Chores' 
  | 'Enjoy Life' 
  | 'Other';

export interface DesireItem {
  id: string;
  text: string;
  conquered: boolean;
}

export interface User {
  phoneNumber: string;
  name: string;
  avatar: string;
  closeFriends: string[];
}

export interface MoodNode {
  name: string;
  color: string;
  subMoods: string[];
}

export interface JournalEntry {
  text: string;
  links: string[];
  images: string[];
}

export interface DayData {
  date: string;
  progress: string;
  focus: FocusCategory[];
  desires: DesireItem[];
  coreMoods: string[];
  specificMoods: string[];
  journal: JournalEntry;
  privacySettings: {
    progress: PrivacyLevel;
    focus: PrivacyLevel;
    desires: PrivacyLevel;
    mood: PrivacyLevel;
    journal: PrivacyLevel;
  };
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  mood?: string;
  focus?: FocusCategory[];
  lastUpdate?: string;
}
