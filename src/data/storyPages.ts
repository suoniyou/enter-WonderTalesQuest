import { StoryPage } from '@/types/adventure';

// 为每个话题生成10页剧情
export const generateStoryPages = (
  topicId: string,
  userName: string,
  conceptId: string
): StoryPage[] => {
  const storyTemplates: Record<string, StoryPage[]> = {
    interpersonal: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: '向导',
          avatar: '🧙‍♂️',
          text: `欢迎来到人际关系的世界，${userName}！在这里，你将学习如何与他人建立美好的关系。`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '我很期待！我想学习如何交到更多的朋友。',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '小精灵莉莉',
          avatar: '🧚',
          text: '友谊的第一步是学会倾听。让我们看看你能不能听懂别人的心声！',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '我明白了，倾听就是用心去理解别人说的话，而不只是听声音。',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '智慧树',
          avatar: '🌳',
          text: '很好！接下来学习表达自己的想法。真诚的表达能让友谊更加深厚。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '我会勇敢地说出自己的感受，同时也尊重别人的想法！',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '友谊使者',
          avatar: '🕊️',
          text: '当朋友遇到困难时，我们要学会支持和鼓励。这是友谊最珍贵的部分。',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我会成为一个可靠的朋友，在朋友需要的时候陪伴在身边！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: '向导',
          avatar: '🧙‍♂️',
          text: '记住，真正的友谊需要时间培养，需要相互理解和包容。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '谢谢你们！我学会了人际关系中最重要的品质：倾听、表达和支持！',
          isPlayer: true,
        },
      },
    ],
    financial: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: '财富精灵',
          avatar: '💰',
          text: `${userName}，欢迎来到财商启蒙的世界！今天我们要学习金钱的秘密。`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '太棒了！我想知道钱是怎么来的，又该怎么用！',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '储蓄罐先生',
          avatar: '🐷',
          text: '金钱来自于劳动和创造价值。让我告诉你储蓄的重要性！',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1554768804-50c1e2b50a6e?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '原来储蓄就像种下种子，会慢慢长成大树！',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '智慧商人',
          avatar: '🎩',
          text: '学会区分"需要"和"想要"，这是理财的第一课。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '我明白了！买东西前要想清楚，这个真的需要吗？',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1579226905180-c3f7c3e5b8f2?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '梦想守护者',
          avatar: '⭐',
          text: '金钱是实现梦想的工具。为梦想制定计划，一步步去实现它！',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1554224311-f4701aa3a0e5?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我要开始为自己的梦想存钱，并学会合理规划！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: '财富精灵',
          avatar: '💰',
          text: '记住，真正的财富不只是金钱，还包括知识、健康和友谊。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1579532536935-619928decd08?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '谢谢！我学会了如何成为金钱的主人，而不是它的奴隶！',
          isPlayer: true,
        },
      },
    ],
    emotional: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: '情绪导师',
          avatar: '🎭',
          text: `${userName}，欢迎来到情绪管理的花园。在这里，我们要认识各种情绪。`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1464820453369-31d2c0b651af?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '有时候我不知道怎么表达自己的感受...',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '快乐精灵',
          avatar: '😊',
          text: '情绪就像天气，有晴天也有雨天，每一种情绪都是正常的。',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '原来生气、难过都是可以的，重要的是如何表达它们！',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '平静之灵',
          avatar: '🧘',
          text: '当情绪来临时，深呼吸，给自己一点时间冷静下来。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '我试试深呼吸...感觉好多了！这个方法真有用！',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '勇气之心',
          avatar: '❤️',
          text: '学会向信任的人倾诉，分享你的感受会让心情变轻松。',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我可以跟爸爸妈妈或者好朋友分享我的心情！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: '情绪导师',
          avatar: '🎭',
          text: '记住，管理情绪不是压抑它，而是理解它、接纳它、合理表达它。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '我学会了！情绪是我的朋友，我要好好照顾它们！',
          isPlayer: true,
        },
      },
    ],
    innovation: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: '发明家',
          avatar: '🔬',
          text: `${userName}，欢迎来到创新实验室！这里是想象力的天堂。`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '哇！这里有好多神奇的发明！我也能创造新东西吗？',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '创意精灵',
          avatar: '💡',
          text: '当然可以！每个人都有创造力，关键是要敢于尝试和想象。',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '我明白了！就算失败了也没关系，重要的是去尝试！',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '思维大师',
          avatar: '🧠',
          text: '观察生活中的问题，思考如何解决它们，这就是创新的开始。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '我要用创意让生活变得更美好！',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '组合艺术家',
          avatar: '🎨',
          text: '创新常常来自于将不同的想法组合在一起，创造出新的可能。',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我会尝试把不同的想法结合起来，创造独特的东西！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: '发明家',
          avatar: '🔬',
          text: '记住，世界上所有伟大的发明都始于一个简单的想法。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '我要勇敢地追求我的创意，让想象力自由飞翔！',
          isPlayer: true,
        },
      },
    ],
    global: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: '世界旅行者',
          avatar: '🌍',
          text: `${userName}，让我带你环游世界，认识不同的文化！`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '太棒了！我想了解世界各地的人们是怎么生活的。',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '文化使者',
          avatar: '🎎',
          text: '世界上有不同的语言、食物、节日和习俗，每一种都很特别！',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '原来世界这么多姿多彩！不同就是美丽！',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '和平鸽',
          avatar: '🕊️',
          text: '尊重和理解不同的文化，我们的世界会更加和谐。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '我要学会欣赏每个文化的独特之处！',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '环保卫士',
          avatar: '🌱',
          text: '我们都生活在同一个地球上，保护环境是每个人的责任。',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1465146633011-14f8e0781093?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我要做地球的好公民，爱护我们共同的家园！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1499198116522-d4afb961c5f0?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: '世界旅行者',
          avatar: '🌍',
          text: '记住，虽然我们来自不同的地方，但我们都是人类大家庭的一员。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '我要用开放的心态拥抱世界，成为真正的世界公民！',
          isPlayer: true,
        },
      },
    ],
    tech: [
      {
        id: 1,
        background: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
        dialogue: {
          id: '1',
          speaker: 'AI助手',
          avatar: '🤖',
          text: `${userName}，欢迎来到科技创新的世界！准备好探索未来了吗？`,
          isPlayer: false,
        },
      },
      {
        id: 2,
        background: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80',
        dialogue: {
          id: '2',
          speaker: userName,
          avatar: '👤',
          text: '是的！我想了解科技是如何改变我们的生活的。',
          isPlayer: true,
        },
      },
      {
        id: 3,
        background: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
        dialogue: {
          id: '3',
          speaker: '数字向导',
          avatar: '💻',
          text: '科技就像魔法，但它是通过人类的智慧和创造力实现的。',
          isPlayer: false,
        },
      },
      {
        id: 4,
        background: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80',
        dialogue: {
          id: '4',
          speaker: userName,
          avatar: '👤',
          text: '原来科技背后是人类的智慧！我也想学习创造科技！',
          isPlayer: true,
        },
      },
      {
        id: 5,
        background: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80',
        dialogue: {
          id: '5',
          speaker: '编程导师',
          avatar: '👨‍💻',
          text: '学习编程就像学习一门新语言，用它可以和电脑对话。',
          isPlayer: false,
        },
      },
      {
        id: 6,
        background: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
        dialogue: {
          id: '6',
          speaker: userName,
          avatar: '👤',
          text: '编程听起来好有趣！我要学会用代码创造东西！',
          isPlayer: true,
        },
      },
      {
        id: 7,
        background: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80',
        dialogue: {
          id: '7',
          speaker: '网络守护者',
          avatar: '🛡️',
          text: '但要记住，在享受科技便利的同时，也要注意网络安全。',
          isPlayer: false,
        },
      },
      {
        id: 8,
        background: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=1200&q=80',
        dialogue: {
          id: '8',
          speaker: userName,
          avatar: '👤',
          text: '我会保护好个人信息，做一个负责任的数字公民！',
          isPlayer: true,
        },
      },
      {
        id: 9,
        background: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=80',
        dialogue: {
          id: '9',
          speaker: 'AI助手',
          avatar: '🤖',
          text: '科技是工具，最重要的是如何用它来帮助他人，让世界更美好。',
          isPlayer: false,
        },
      },
      {
        id: 10,
        background: 'https://images.unsplash.com/photo-1484807352052-23338990c6c6?w=1200&q=80',
        dialogue: {
          id: '10',
          speaker: userName,
          avatar: '👤',
          text: '我要用科技的力量创造美好，成为未来的创新者！',
          isPlayer: true,
        },
      },
    ],
  };

  return storyTemplates[topicId] || storyTemplates.interpersonal;
};
