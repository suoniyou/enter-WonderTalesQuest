export interface Character {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string;
}

export interface World {
  id: string;
  name: string;
  emoji: string;
  gradient: string;
  description: string;
  lesson: string;
  locked: boolean;
  progress: number;
}

export interface StoryDialogue {
  id: string;
  character: string;
  text: string;
  isPlayer: boolean;
}

export interface Story {
  worldId: string;
  dialogues: StoryDialogue[];
  currentIndex: number;
}
