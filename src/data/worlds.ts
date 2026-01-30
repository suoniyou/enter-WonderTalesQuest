import { World } from '@/types/adventure';

export const worlds: World[] = [
  {
    id: 'courage-forest',
    name: '勇气森林',
    emoji: '🌲',
    gradient: 'linear-gradient(135deg, #86C232 0%, #61892F 100%)',
    description: '学习勇敢面对挑战',
    lesson: '勇气',
    locked: false,
    progress: 0,
  },
  {
    id: 'friendship-island',
    name: '友谊岛',
    emoji: '🏝️',
    gradient: 'linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)',
    description: '学习珍惜朋友',
    lesson: '友谊',
    locked: false,
    progress: 0,
  },
  {
    id: 'honesty-castle',
    name: '诚实城堡',
    emoji: '🏰',
    gradient: 'linear-gradient(135deg, #BA68C8 0%, #7B1FA2 100%)',
    description: '学习诚实的重要性',
    lesson: '诚实',
    locked: false,
    progress: 0,
  },
  {
    id: 'kindness-valley',
    name: '善良谷',
    emoji: '🌸',
    gradient: 'linear-gradient(135deg, #FF8A80 0%, #FF5252 100%)',
    description: '学习善待他人',
    lesson: '善良',
    locked: false,
    progress: 0,
  },
];
