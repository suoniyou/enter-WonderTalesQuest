export interface UserCharacter {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  interests: string[];
  avatar?: string; // Base64 or URL
  createdAt: string;
}

export interface Character {
  id: string;
  name: string;
  avatar: string;
  description: string;
  color: string;
}

export interface GameMode {
  id: 'mystery-box' | 'exploration';
  name: string;
  description: string;
  icon: string;
}

export interface Topic {
  id: string;
  name: string;
  description: string;
  gradient: string;
  icon: string;
}

export interface WorldConcept {
  id: string;
  topicId: string;
  name: string;
  description: string;
  imageUrl: string;
  scenario: string;
  lesson: string;
}

export interface Companion {
  id: string;
  name: string;
  avatar: string;
  personality: string;
  skill: string;
  color: string;
}

export interface StoryDialogue {
  id: string;
  speaker: string;
  avatar: string;
  text: string;
  isPlayer: boolean;
  background?: string;
}

export interface StoryPage {
  id: number;
  dialogue: StoryDialogue;
  background: string;
}
