import { GoogleGenAI, Type } from "@google/genai";
import { DayData, DesireItem } from "../types";

const getClient = () => {
  // @ts-ignore
  const apiKey = process.env.API_KEY || import.meta.env.VITE_API_KEY;
  if (!apiKey) {
    console.error("API Key not found!");
    return { models: { generateContent: async () => ({ text: '' }) } } as any; 
  }
  return new GoogleGenAI({ apiKey });
};

export const generateDailyInsight = async (data: DayData): Promise<string> => {
  try {
    const ai = getClient();
    const desiresText = data.desires.map(d => \`\${d.text} (\${d.conquered ? 'achieved' : 'pending'})\`).join(', ');

    const prompt = \`
      Act as a supportive, empathetic, and wise life coach.
      Analyze the following daily entry from a user and provide a short, 2-sentence encouraging insight or reflection.
      
      User's Entry:
      - Moods: \${data.coreMoods.join(', ')} (\${data.specificMoods.join(', ')})
      - Today's Focus: \${data.focus.join(', ')}
      - Progress Made: \${data.progress}
      - Desires: \${desiresText}
      - Journal Snippet: \${data.journal.text.substring(0, 200)}...
      
      Keep the tone warm and personal.
    \`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Keep going, you're doing great!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate insight at the moment.";
  }
};

export const parseVoiceEntry = async (transcribedText: string): Promise<Partial<DayData>> => {
  try {
    const ai = getClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: \`
        Analyze the following voice diary entry and extract the user's likely Focus Categories, Core Emotions, Specific Emotions, Desires, Progress, and the raw diary text.
        
        Voice Entry: "\${transcribedText}"
        
        Rules:
        1. 'focus' must be selected from: Relationship, Academics, Career, Self-Awareness, Home, Chores, Enjoy Life, Other.
        2. 'coreMoods' must be selected from: Mad, Scared, Joyful, Powerful, Peaceful, Sad.
        3. 'specificMoods' should be inferred if possible, otherwise empty.
        4. 'progress' should be a summary of achievements mentioned.
        5. 'desires' should be a list of distinct things the user wants.
        6. 'journalText' should be a cleaned up version of the voice entry suitable for a diary.
      \`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            focus: { type: Type.ARRAY, items: { type: Type.STRING } },
            coreMoods: { type: Type.ARRAY, items: { type: Type.STRING } },
            specificMoods: { type: Type.ARRAY, items: { type: Type.STRING } },
            progress: { type: Type.STRING },
            desires: { type: Type.ARRAY, items: { type: Type.STRING } },
            journalText: { type: Type.STRING }
          }
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    const desireItems: DesireItem[] = (result.desires || []).map((text: string) => ({
      id: Math.random().toString(36).substr(2, 9),
      text: text,
      conquered: false
    }));

    return {
      focus: result.focus || [],
      coreMoods: result.coreMoods || [],
      specificMoods: result.specificMoods || [],
      progress: result.progress || "",
      desires: desireItems,
      journal: { text: result.journalText || transcribedText, links: [], images: [] }
    };

  } catch (error) {
    console.error("Gemini Parse Error:", error);
    return {};
  }
};
