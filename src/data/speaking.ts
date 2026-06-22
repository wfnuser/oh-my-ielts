import type { Deck, WritingCard } from './writing';

// ─────────────────────────────────────────────
// IELTS Speaking — 口语万能句（精简版）
// 来源：「15个雅思口语加分句型」「雅思口语8.0万金油句式」「雅思口语万能句7分速成」
// cn = 中文释义；en = 句型；example = 一个完整例句（英文 + 中文）。
// 一张卡 = 一个句型。
// ─────────────────────────────────────────────

const cards: WritingCard[] = [
  // ===== 加分句型 =====
  {
    cn: "老实说…",
    en: "To be honest, ...",
    topic: "加分句型",
    example: "To be honest, I'm not really into sports. 老实说，我不是很喜欢运动。",
  },
  {
    cn: "我一直想要…（接动词原形）",
    en: "I've always wanted to + 动词原形",
    topic: "加分句型",
    example: "I've always wanted to learn Spanish. 我一直想学西班牙语。",
  },
  {
    cn: "这有点像…（接名词/动名词）",
    en: "It's kind of like + 名词/动名词",
    topic: "加分句型",
    example: "It's kind of like starting a new chapter. 这有点像开启新篇章。",
  },
  {
    cn: "这让我觉得…（接形容词）",
    en: "It makes me feel + 形容词",
    topic: "加分句型",
    example: "It makes me feel relaxed. 这让我觉得放松。",
  },

  // ===== 表达观点 =====
  {
    cn: "就个人而言…",
    en: "Personally speaking, ...",
    topic: "表达观点",
    example: "Personally speaking, I prefer travelling alone. 就个人而言，我更喜欢独自旅行。",
  },
  {
    cn: "在我看来…（接句子）",
    en: "From my point of view, + 句子",
    topic: "表达观点",
    example: "From my point of view, technology makes life easier. 在我看来，科技让生活更方便。",
  },
  {
    cn: "我倾向于认为…",
    en: "I tend to think that ...",
    topic: "表达观点",
    example: "I tend to think that hard work matters more than talent. 我倾向于认为努力比天赋更重要。",
  },

  // ===== 表达异议 =====
  {
    cn: "恐怕我不同意。",
    en: "I'm afraid I disagree.",
    topic: "表达异议",
    example: "I'm afraid I disagree. Money isn't everything. 恐怕我不同意，金钱并非一切。",
  },
  {
    cn: "我必须不同意……的观点",
    en: "I must disagree with the view that ...",
    topic: "表达异议",
    example: "I must disagree with the view that exams are the only way to assess students. 我必须不同意考试是评估学生唯一方式的观点。",
  },

  // ===== 请求重复 =====
  {
    cn: "你能再重复一下问题吗？",
    en: "Could you please repeat the question?",
    topic: "请求重复",
    example: "Sorry, could you please repeat the question? 抱歉，你能再重复一下问题吗？",
  },
  {
    cn: "我没太明白，你是指……吗？",
    en: "I didn't quite get that. Did you mean ...?",
    topic: "请求重复",
    example: "I didn't quite get that. Did you mean my hometown? 我没太明白，你是指我的家乡吗？",
  },

  // ===== 争取思考时间 =====
  {
    cn: "这真是个难题，我从来没想过…",
    en: "That's really a difficult question. I've never thought about it ...",
    topic: "争取思考",
    example: "That's really a difficult question. I've never thought about it before. 这真是个难题，我以前从没想过。",
  },
  {
    cn: "我对这个问题不太熟，但我猜主要原因是…",
    en: "I'm not so familiar with this question, but I guess the main reason is that ...",
    topic: "争取思考",
    example: "I'm not so familiar with this question, but I guess the main reason is that people are busier now. 我对这个问题不太熟，但我猜主要原因是人们现在更忙了。",
  },
  {
    cn: "从我的个人经验来看，我觉得…",
    en: "Based on my personal experience, I think ...",
    topic: "争取思考",
    example: "Based on my personal experience, I think small classes work better. 从我的个人经验来看，我觉得小班教学效果更好。",
  },

  // ===== 举例 =====
  {
    cn: "以……为例",
    en: "Take ... for example.",
    topic: "举例",
    example: "Take my brother for example. He learned coding entirely online. 以我哥哥为例，他完全靠网络学会了编程。",
  },
  {
    cn: "这方面的一个好例子是…",
    en: "A good example of this is ...",
    topic: "举例",
    example: "A good example of this is online shopping during festivals. 这方面的一个好例子是节日期间的网购。",
  },

  // ===== 原因 / 优缺点 =====
  {
    cn: "一方面……另一方面……",
    en: "On the one hand ..., on the other hand ...",
    topic: "原因优缺点",
    example: "On the one hand, it saves time; on the other hand, it can be expensive. 一方面它省时间，另一方面它可能很贵。",
  },
  {
    cn: "这无疑是积极的，原因很简单，即…",
    en: "This is undoubtedly positive for the simple reason that ...",
    topic: "原因优缺点",
    example: "This is undoubtedly positive for the simple reason that it creates jobs. 这无疑是积极的，原因很简单，即它创造了就业。",
  },

  // ===== 衔接过渡 =====
  {
    cn: "此外，我还想提一点…",
    en: "In addition, I should mention that ...",
    topic: "衔接过渡",
    example: "In addition, I should mention that the price is quite reasonable. 此外，我还想提一点，价格相当合理。",
  },

  // ===== 推测分析 =====
  {
    cn: "很难预测未来，但我猜我们可能…",
    en: "It's hard to predict the future, but I suppose we might ...",
    topic: "推测分析",
    example: "It's hard to predict the future, but I suppose we might rely more on AI. 很难预测未来，但我猜我们可能会更依赖人工智能。",
  },
  {
    cn: "让我们一步步来看，首先…",
    en: "Let's look at this step by step. To begin with, ...",
    topic: "推测分析",
    example: "Let's look at this step by step. To begin with, we need more data. 让我们一步步来看，首先，我们需要更多数据。",
  },

  // ===== 总结结束 =====
  {
    cn: "所以，我想这就是主要原因了。",
    en: "So, I guess this would be the main reason.",
    topic: "总结结束",
    example: "So, I guess this would be the main reason why I chose this city. 所以，我想这就是我选择这座城市的主要原因了。",
  },
  {
    cn: "对，我就是这么想的。",
    en: "Well, that's what I think.",
    topic: "总结结束",
    example: "Well, that's what I think. 对，我就是这么想的。",
  },
];

export const speakingDecks: Deck[] = [
  {
    id: "speaking-patterns",
    name: "口语万能句",
    icon: "🗣️",
    cards,
  },
];
