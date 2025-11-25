export interface Goal {
  id: string;
  text: string;
}

export interface DayData {
  letter: string;
  day: number;
  goals: string[]; // The prompt example shows goals as strings, but we might want IDs. 
  // "goals": ["Bugün 10 dakika tefekkür et", ...]
  // If we just store strings, that's fine.
}

export interface AlphabetData {
  alphabet: DayData[];
}
