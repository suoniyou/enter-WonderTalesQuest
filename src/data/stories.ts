import { StoryDialogue } from '@/types/adventure';

export const stories: Record<string, StoryDialogue[]> = {
  'courage-forest': [
    {
      id: '1',
      character: '小松鼠奇奇',
      text: '你好！欢迎来到勇气森林。我是小松鼠奇奇，我需要你的帮助！',
      isPlayer: false,
    },
    {
      id: '2',
      character: '小松鼠奇奇',
      text: '森林深处有一棵会发光的神奇树，但是通往那里的路上有很多黑暗的地方，我有点害怕...',
      isPlayer: false,
    },
    {
      id: '3',
      character: '你',
      text: '不要害怕！我们一起去，有你陪着我也不怕了。',
      isPlayer: true,
    },
    {
      id: '4',
      character: '小松鼠奇奇',
      text: '真的吗？有你在身边，我感觉勇敢多了！让我们手拉手一起前进吧！',
      isPlayer: false,
    },
    {
      id: '5',
      character: '叙述者',
      text: '你们勇敢地穿过了黑暗的森林，终于来到了发光树前。树上的光芒温暖而明亮。',
      isPlayer: false,
    },
    {
      id: '6',
      character: '神奇树',
      text: '你们展现了真正的勇气！记住：勇气不是不害怕，而是即使害怕也要前进。',
      isPlayer: false,
    },
  ],
  'friendship-island': [
    {
      id: '1',
      character: '小海豚朵朵',
      text: '嗨！我是小海豚朵朵！你愿意和我一起玩捉迷藏吗？',
      isPlayer: false,
    },
    {
      id: '2',
      character: '你',
      text: '当然愿意！这听起来很有趣！',
      isPlayer: true,
    },
    {
      id: '3',
      character: '小海豚朵朵',
      text: '太好了！但是玩着玩着，我的另一个朋友小乌龟慢慢也想加入，你介意吗？',
      isPlayer: false,
    },
    {
      id: '4',
      character: '你',
      text: '朋友越多越开心！让小乌龟也一起玩吧！',
      isPlayer: true,
    },
    {
      id: '5',
      character: '小海豚朵朵',
      text: '你真是个好朋友！谢谢你让我们都感到被接纳和开心。',
      isPlayer: false,
    },
    {
      id: '6',
      character: '叙述者',
      text: '你学会了：真正的友谊是包容和分享快乐，朋友越多，快乐越多！',
      isPlayer: false,
    },
  ],
  'honesty-castle': [
    {
      id: '1',
      character: '城堡守卫',
      text: '站住！要进入诚实城堡，你必须通过诚实测试。',
      isPlayer: false,
    },
    {
      id: '2',
      character: '城堡守卫',
      text: '你今天有没有做错过什么事情？',
      isPlayer: false,
    },
    {
      id: '3',
      character: '你',
      text: '有的，今天早上我不小心打碎了杯子，但我告诉了妈妈实话。',
      isPlayer: true,
    },
    {
      id: '4',
      character: '城堡守卫',
      text: '很好！诚实需要勇气。即使可能会受到批评，说实话总是正确的选择。',
      isPlayer: false,
    },
    {
      id: '5',
      character: '城堡守卫',
      text: '城堡的大门为你敞开！记住：诚实是最珍贵的品质。',
      isPlayer: false,
    },
  ],
  'kindness-valley': [
    {
      id: '1',
      character: '小刺猬尖尖',
      text: '呜呜...我摔倒了，身上全是泥巴...',
      isPlayer: false,
    },
    {
      id: '2',
      character: '你',
      text: '别哭了，让我帮你清理一下吧！',
      isPlayer: true,
    },
    {
      id: '3',
      character: '小刺猬尖尖',
      text: '真的吗？但是我浑身都是刺，你不怕被扎到吗？',
      isPlayer: false,
    },
    {
      id: '4',
      character: '你',
      text: '没关系，我小心一点就好。朋友之间互相帮助是应该的！',
      isPlayer: true,
    },
    {
      id: '5',
      character: '小刺猬尖尖',
      text: '谢谢你！你真善良。你让我明白，善良不需要理由。',
      isPlayer: false,
    },
    {
      id: '6',
      character: '叙述者',
      text: '你的善良就像阳光，温暖了小刺猬的心。记住：善良会让世界变得更美好！',
      isPlayer: false,
    },
  ],
};
