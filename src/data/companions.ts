import { Companion } from '@/types/adventure';

// 动态生成同伴的函数
export const generateCompanions = (worldConceptId: string): Companion[] => {
  const companionPool = [
    { name: '小智', avatar: '🤖', personality: '逻辑思维强', skill: '分析问题' },
    { name: '艾米', avatar: '🦋', personality: '温柔善良', skill: '情感共鸣' },
    { name: '雷克斯', avatar: '🦖', personality: '勇敢坚强', skill: '克服困难' },
    { name: '莉莉', avatar: '🌸', personality: '创意无限', skill: '想象力' },
    { name: '奥利', avatar: '🦉', personality: '博学多识', skill: '知识储备' },
    { name: '萨米', avatar: '🐬', personality: '活泼开朗', skill: '社交能力' },
    { name: '泰迪', avatar: '🧸', personality: '忠诚可靠', skill: '团队协作' },
    { name: '星星', avatar: '⭐', personality: '乐观向上', skill: '鼓舞他人' },
  ];

  // 随机选择5个同伴
  const shuffled = [...companionPool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5).map((companion, index) => ({
    ...companion,
    id: `${worldConceptId}-companion-${index}`,
  }));
};
