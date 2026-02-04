import { MoodNode, FocusCategory, Friend } from './types';

export const FOCUS_CATEGORIES: FocusCategory[] = [
  'Relationship', 'Academics', 'Career', 'Self-Awareness', 'Home', 'Chores', 'Enjoy Life', 'Other'
];

export const MOOD_WHEEL: MoodNode[] = [
  {
    name: 'Mad',
    color: 'bg-red-500',
    subMoods: ['Hurt', 'Hostile', 'Angry', 'Selfish', 'Hateful', 'Critical', 'Skeptical', 'Irritated', 'Jealous', 'Furious', 'Aggressive', 'Frustrated']
  },
  {
    name: 'Scared',
    color: 'bg-orange-400',
    subMoods: ['Rejected', 'Confused', 'Helpless', 'Submissive', 'Insecure', 'Anxious', 'Embarrassed', 'Overwhelmed', 'Worried', 'Inadequate', 'Weak', 'Threatened']
  },
  {
    name: 'Joyful',
    color: 'bg-yellow-400',
    subMoods: ['Excited', 'Sexy', 'Energetic', 'Playful', 'Creative', 'Aware', 'Proud', 'Optimistic', 'Hopeful', 'Amused', 'Confident', 'Ecstatic']
  },
  {
    name: 'Powerful',
    color: 'bg-lime-500',
    subMoods: ['Proud', 'Respected', 'Appreciated', 'Hopeful', 'Important', 'Faithful', 'Valuable', 'Confident', 'Intelligent', 'Successful', 'Empowered', 'Satisfied']
  },
  {
    name: 'Peaceful',
    color: 'bg-teal-400',
    subMoods: ['Content', 'Thoughtful', 'Intimate', 'Loving', 'Trusting', 'Nurturing', 'Relaxed', 'Relieved', 'Responsive', 'Serene', 'Sentimental', 'Thankful']
  },
  {
    name: 'Sad',
    color: 'bg-indigo-400',
    subMoods: ['Guilty', 'Ashamed', 'Depressed', 'Lonely', 'Bored', 'Tired', 'Remorseful', 'Inferior', 'Empty', 'Abandoned', 'Isolated', 'Apathetic']
  }
];

export const MOCK_FRIENDS: Friend[] = [
  { 
    id: '1', 
    name: 'Alice', 
    avatar: 'https://picsum.photos/seed/alice/50/50',
    mood: 'Mad',
    focus: ['Relationship'],
    lastUpdate: '10m ago'
  },
  { 
    id: '2', 
    name: 'Bob', 
    avatar: 'https://picsum.photos/seed/bob/50/50',
    mood: 'Joyful',
    focus: ['Career', 'Enjoy Life'],
    lastUpdate: '2h ago'
  },
  { 
    id: '3', 
    name: 'Charlie', 
    avatar: 'https://picsum.photos/seed/charlie/50/50',
    mood: 'Sad',
    focus: ['Self-Awareness'],
    lastUpdate: '5h ago'
  },
];
