import { Topic } from '@/types/adventure';

export const topics: Topic[] = [
  {
    id: 'interpersonal',
    name: '人际关系',
    description: '学习如何与他人相处、沟通和建立友谊',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    icon: '👥',
  },
  {
    id: 'financial',
    name: '财商启蒙',
    description: '了解金钱概念、储蓄和价值交换',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    icon: '💰',
  },
  {
    id: 'emotional',
    name: '情绪管理',
    description: '认识情绪、表达感受和调节心情',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    icon: '❤️',
  },
  {
    id: 'innovation',
    name: '创新能力',
    description: '培养创造力、解决问题和独立思考',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    icon: '💡',
  },
  {
    id: 'global',
    name: '国际视野',
    description: '了解不同文化、培养包容心态',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    icon: '🌍',
  },
  {
    id: 'tech',
    name: '科技创新',
    description: '探索科技世界、培养数字素养',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    icon: '🚀',
  },
];
