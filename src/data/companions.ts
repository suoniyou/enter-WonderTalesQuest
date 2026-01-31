import { Companion } from '@/types/adventure';

const companionPool = [
  { name: '小智', avatar: '🦊', personality: '聪明机智', skill: '解决问题', color: '#FF6B6B' },
  { name: '艾米', avatar: '🐰', personality: '温柔善良', skill: '情感共鸣', color: '#4ECDC4' },
  { name: '雷克斯', avatar: '🦁', personality: '勇敢坚强', skill: '克服困难', color: '#FFA726' },
  { name: '莉莉', avatar: '🦄', personality: '创意无限', skill: '想象力', color: '#BA68C8' },
  { name: '奥利', avatar: '🦉', personality: '博学多识', skill: '知识储备', color: '#FFB74D' },
  { name: '萨米', avatar: '🐬', personality: '活泼开朗', skill: '社交能力', color: '#64B5F6' },
  { name: '泰迪', avatar: '🐻', personality: '忠诚可靠', skill: '团队协作', color: '#81C784' },
  { name: '星星', avatar: '⭐', personality: '乐观向上', skill: '鼓舞他人', color: '#FFD54F' },
  { name: '露娜', avatar: '🌙', personality: '沉稳冷静', skill: '战略思维', color: '#9575CD' },
  { name: '火花', avatar: '🔥', personality: '热情洋溢', skill: '激发动力', color: '#FF7043' },
];

// 为每个世界概念动态生成5个同伴
export const generateCompanions = (worldConceptId: string): Companion[] => {
  // 使用世界概念ID作为随机种子，确保同一世界总是生成相同的同伴
  const seed = worldConceptId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // 基于种子的伪随机打乱
  const shuffled = [...companionPool].sort((a, b) => {
    const hashA = (a.name.charCodeAt(0) + seed) % 100;
    const hashB = (b.name.charCodeAt(0) + seed) % 100;
    return hashA - hashB;
  });

  return shuffled.slice(0, 5).map((companion, index) => ({
    ...companion,
    id: `${worldConceptId}-companion-${index}`,
  }));
};
