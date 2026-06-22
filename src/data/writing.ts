export interface WritingCard {
  cn: string;      // Chinese meaning (shown on front)
  en: string;      // English collocation (shown on back)
  topic: string;   // topic group name
  example?: string; // optional example sentence
}

export interface Deck {
  id: string;
  name: string;
  icon: string;
  cards: WritingCard[];
}

// ─────────────────────────────────────────────
// Task 2 Collocations
// ─────────────────────────────────────────────

const educationCards: WritingCard[] = [
  { cn: "终身学习", en: "lifelong learning", topic: "Education" },
  { cn: "获取知识", en: "acquire knowledge", topic: "Education" },
  { cn: "培养批判性思维", en: "foster critical thinking skills", topic: "Education" },
  { cn: "高等教育", en: "higher education", topic: "Education" },
  { cn: "学术卓越", en: "academic excellence", topic: "Education" },
  { cn: "教育改革", en: "educational reform", topic: "Education" },
  { cn: "职业培训", en: "vocational training", topic: "Education" },
  { cn: "标准化测试", en: "standardised testing", topic: "Education" },
  { cn: "学费", en: "tuition fees", topic: "Education" },
  { cn: "教育不平等", en: "educational inequality", topic: "Education" },
  { cn: "培养创造力", en: "stimulate creativity", topic: "Education" },
  { cn: "提升实践技能", en: "equip students with practical skills", topic: "Education" },
  { cn: "拓宽学生视野", en: "broaden students' horizons", topic: "Education" },
  { cn: "鼓励终身学习", en: "encourage lifelong learning", topic: "Education" },
  { cn: "课程设置", en: "curriculum development", topic: "Education" },
  { cn: "学业表现", en: "academic performance", topic: "Education" },
  { cn: "学生参与度", en: "student engagement", topic: "Education" },
  { cn: "学习成果", en: "learning outcomes", topic: "Education" },
  { cn: "教学方法", en: "teaching methods", topic: "Education" },
  { cn: "教育机会", en: "educational opportunity", topic: "Education" },
  { cn: "学习动力", en: "learning motivation", topic: "Education" },
  { cn: "扮演关键角色", en: "play a crucial role in", topic: "Education" },
  { cn: "满足需求", en: "meet the need of", topic: "Education" },
  { cn: "实现巨大成功", en: "achieve huge success", topic: "Education" },
  { cn: "自主学习", en: "independent learning", topic: "Education" },
  { cn: "合作学习", en: "collaborative learning", topic: "Education" },
  { cn: "个性化学习", en: "personalized learning", topic: "Education" },
  { cn: "教育政策", en: "educational policy", topic: "Education" },
  { cn: "教师专业发展", en: "professional development for educators", topic: "Education" },
  { cn: "学习困难", en: "learning difficulties", topic: "Education" },
  { cn: "核心课程", en: "core curriculum", topic: "Education" },
  { cn: "寄宿学校", en: "boarding school", topic: "Education" },
  { cn: "提高教育质量", en: "improve the quality of education", topic: "Education" },
  { cn: "因材施教", en: "tailor education to individual needs", topic: "Education" },
  { cn: "大班教学", en: "large class sizes", topic: "Education" },
  { cn: "获得奖学金", en: "receive a scholarship", topic: "Education" },
  { cn: "辍学率", en: "school dropout rate", topic: "Education" },
  { cn: "培养全面发展的学生", en: "develop well-rounded students", topic: "Education" },
  { cn: "强化记忆学习", en: "rote learning", topic: "Education" },
  { cn: "培养解决问题的能力", en: "develop problem-solving skills", topic: "Education" },
];

const environmentCards: WritingCard[] = [
  { cn: "气候变化", en: "climate change", topic: "Environment" },
  { cn: "全球变暖", en: "global warming", topic: "Environment" },
  { cn: "碳足迹", en: "carbon footprint", topic: "Environment" },
  { cn: "环境退化", en: "environmental degradation", topic: "Environment" },
  { cn: "碳排放", en: "carbon emissions", topic: "Environment" },
  { cn: "可持续发展", en: "sustainable development", topic: "Environment" },
  { cn: "可再生能源", en: "renewable energy", topic: "Environment" },
  { cn: "温室效应", en: "greenhouse effect", topic: "Environment" },
  { cn: "生物多样性保护", en: "biodiversity preservation", topic: "Environment" },
  { cn: "生态平衡", en: "ecological balance", topic: "Environment" },
  { cn: "自然资源", en: "natural resources", topic: "Environment" },
  { cn: "空气污染", en: "air pollution", topic: "Environment" },
  { cn: "水污染", en: "water pollution", topic: "Environment" },
  { cn: "塑料污染", en: "plastic pollution", topic: "Environment" },
  { cn: "工业废物", en: "industrial waste", topic: "Environment" },
  { cn: "废物管理", en: "waste management", topic: "Environment" },
  { cn: "排放温室气体", en: "emission of greenhouse gases", topic: "Environment" },
  { cn: "燃烧化石燃料", en: "burning fossil fuels", topic: "Environment" },
  { cn: "耗尽自然资源", en: "deplete natural resources", topic: "Environment" },
  { cn: "应对气候变化", en: "fight climate change", topic: "Environment" },
  { cn: "减少碳足迹", en: "reduce carbon footprint", topic: "Environment" },
  { cn: "提高生态意识", en: "raise ecological consciousness", topic: "Environment" },
  { cn: "节约能源", en: "conserve energy", topic: "Environment" },
  { cn: "促进环保技术", en: "promote environmentally friendly technology", topic: "Environment" },
  { cn: "遏制环境恶化", en: "curb environmental deterioration", topic: "Environment" },
  { cn: "清洁能源", en: "clean energy", topic: "Environment" },
  { cn: "能源效率", en: "energy efficiency", topic: "Environment" },
  { cn: "绿色技术", en: "green technology", topic: "Environment" },
  { cn: "循环经济", en: "circular economy", topic: "Environment" },
  { cn: "碳中和", en: "carbon neutrality", topic: "Environment" },
  { cn: "环境可持续性", en: "environmental sustainability", topic: "Environment" },
  { cn: "生态友好型解决方案", en: "eco-friendly solutions", topic: "Environment" },
  { cn: "海平面上升", en: "sea level rise", topic: "Environment" },
  { cn: "极端天气", en: "extreme weather", topic: "Environment" },
  { cn: "野生动物保护", en: "wildlife conservation", topic: "Environment" },
  { cn: "栖息地保护", en: "habitat preservation", topic: "Environment" },
  { cn: "非法砍伐和毁林", en: "illegal logging and deforestation", topic: "Environment" },
  { cn: "垃圾分类", en: "sort daily garbage", topic: "Environment" },
  { cn: "严重的环境退化", en: "serious environmental degradation", topic: "Environment" },
  { cn: "抵消碳排放", en: "offset carbon emissions", topic: "Environment" },
  { cn: "环境监管", en: "environmental regulation", topic: "Environment" },
  { cn: "濒危物种", en: "endangered species", topic: "Environment" },
  { cn: "生态系统服务", en: "ecosystem services", topic: "Environment" },
  { cn: "污染控制", en: "pollution control", topic: "Environment" },
  { cn: "绿色建筑", en: "green building", topic: "Environment" },
];

const technologyCards: WritingCard[] = [
  { cn: "人工智能", en: "artificial intelligence", topic: "Technology" },
  { cn: "尖端技术", en: "cutting-edge technology", topic: "Technology" },
  { cn: "技术进步", en: "technological advancement", topic: "Technology" },
  { cn: "数字化转型", en: "digital transformation", topic: "Technology" },
  { cn: "数字鸿沟", en: "digital divide", topic: "Technology" },
  { cn: "网络安全措施", en: "cybersecurity measures", topic: "Technology" },
  { cn: "数字素养", en: "digital literacy", topic: "Technology" },
  { cn: "侵犯隐私权", en: "violate privacy rights", topic: "Technology" },
  { cn: "泄露个人数据", en: "compromise personal data", topic: "Technology" },
  { cn: "加剧社会不平等", en: "exacerbate social inequality", topic: "Technology" },
  { cn: "取代人类工人", en: "displace human workers", topic: "Technology" },
  { cn: "消除传统工作", en: "eliminate traditional jobs", topic: "Technology" },
  { cn: "促进技术创新", en: "foster technological innovation", topic: "Technology" },
  { cn: "弥合数字鸿沟", en: "bridge the digital divide", topic: "Technology" },
  { cn: "推动数字素养", en: "promote digital literacy", topic: "Technology" },
  { cn: "确保公平获取", en: "ensure equitable access", topic: "Technology" },
  { cn: "建立道德准则", en: "establish ethical guidelines", topic: "Technology" },
  { cn: "优化运营效率", en: "optimize operational efficiency", topic: "Technology" },
  { cn: "颠覆性技术", en: "disruptive technology", topic: "Technology" },
  { cn: "远程工作", en: "remote work", topic: "Technology" },
  { cn: "虚拟现实", en: "virtual reality", topic: "Technology" },
  { cn: "智能手机成瘾", en: "smartphone addiction", topic: "Technology" },
  { cn: "自动化流程", en: "automated processes", topic: "Technology" },
  { cn: "利用安全漏洞", en: "exploit security vulnerabilities", topic: "Technology" },
  { cn: "扰乱传统行业", en: "disrupt traditional industries", topic: "Technology" },
  { cn: "危及就业安全", en: "threaten job security", topic: "Technology" },
  { cn: "加速数字化转型", en: "accelerate digital transformation", topic: "Technology" },
  { cn: "实施强有力的监管", en: "implement robust regulations", topic: "Technology" },
  { cn: "竞争优势", en: "competitive advantage", topic: "Technology" },
  { cn: "机器学习", en: "machine learning", topic: "Technology" },
  { cn: "大数据分析", en: "big data analytics", topic: "Technology" },
  { cn: "技术监管", en: "technological surveillance", topic: "Technology" },
  { cn: "互联设备", en: "connected devices", topic: "Technology" },
  { cn: "技术依赖", en: "technology dependence", topic: "Technology" },
  { cn: "网络欺凌", en: "cyberbullying", topic: "Technology" },
];

const healthCards: WritingCard[] = [
  { cn: "医疗保健系统", en: "healthcare system", topic: "Health" },
  { cn: "公共卫生", en: "public health", topic: "Health" },
  { cn: "心理健康", en: "mental health", topic: "Health" },
  { cn: "健康的生活方式", en: "healthy lifestyle", topic: "Health" },
  { cn: "慢性病", en: "chronic disease", topic: "Health" },
  { cn: "传染病", en: "infectious disease", topic: "Health" },
  { cn: "疾病预防", en: "disease prevention", topic: "Health" },
  { cn: "久坐的生活方式", en: "sedentary lifestyle", topic: "Health" },
  { cn: "肥胖症流行", en: "obesity epidemic", topic: "Health" },
  { cn: "控制肥胖症", en: "curb the obesity epidemic", topic: "Health" },
  { cn: "预防性医疗保健", en: "preventative healthcare", topic: "Health" },
  { cn: "营养素养", en: "nutritional literacy", topic: "Health" },
  { cn: "健康意识", en: "health awareness", topic: "Health" },
  { cn: "健康不平等", en: "health inequality", topic: "Health" },
  { cn: "医疗费用", en: "healthcare costs", topic: "Health" },
  { cn: "身体健康", en: "physical health", topic: "Health" },
  { cn: "心理医疗保健", en: "mental healthcare", topic: "Health" },
  { cn: "医疗可及性", en: "healthcare access", topic: "Health" },
  { cn: "治疗方案", en: "treatment options", topic: "Health" },
  { cn: "医学研究", en: "medical research", topic: "Health" },
  { cn: "医疗改革", en: "healthcare reform", topic: "Health" },
  { cn: "健康促进", en: "health promotion", topic: "Health" },
  { cn: "医疗干预", en: "medical intervention", topic: "Health" },
  { cn: "健康筛查", en: "health screening", topic: "Health" },
  { cn: "普遍医疗保险", en: "universal healthcare coverage", topic: "Health" },
  { cn: "焦虑与抑郁", en: "anxiety and depression", topic: "Health" },
  { cn: "体力活动", en: "physical activity", topic: "Health" },
  { cn: "饮食不均衡", en: "unbalanced diet", topic: "Health" },
  { cn: "医疗资源分配", en: "allocation of medical resources", topic: "Health" },
  { cn: "健康监测", en: "health monitoring", topic: "Health" },
];

const crimeCards: WritingCard[] = [
  { cn: "犯罪预防", en: "crime prevention", topic: "Crime & Justice" },
  { cn: "威慑犯罪", en: "deter crime", topic: "Crime & Justice" },
  { cn: "打击犯罪", en: "combat crime", topic: "Crime & Justice" },
  { cn: "降低犯罪率", en: "reduce crime", topic: "Crime & Justice" },
  { cn: "执法", en: "law enforcement", topic: "Crime & Justice" },
  { cn: "刑事司法", en: "criminal justice", topic: "Crime & Justice" },
  { cn: "青少年犯罪", en: "juvenile crime", topic: "Crime & Justice" },
  { cn: "网络犯罪", en: "cyber crime", topic: "Crime & Justice" },
  { cn: "白领犯罪", en: "white-collar crime", topic: "Crime & Justice" },
  { cn: "暴力犯罪", en: "violent crime", topic: "Crime & Justice" },
  { cn: "社区服务", en: "community service", topic: "Crime & Justice" },
  { cn: "监禁判决", en: "prison sentence", topic: "Crime & Justice" },
  { cn: "实施犯罪", en: "commit a crime", topic: "Crime & Justice" },
  { cn: "违法", en: "break the law", topic: "Crime & Justice" },
  { cn: "青少年犯罪行为", en: "juvenile delinquency", topic: "Crime & Justice" },
  { cn: "飙升的犯罪率", en: "soaring crime rates", topic: "Crime & Justice" },
  { cn: "逃脱惩罚", en: "escape punishment", topic: "Crime & Justice" },
  { cn: "造就未来罪犯", en: "breed future offenders", topic: "Crime & Justice" },
  { cn: "犯罪记录", en: "criminal record", topic: "Crime & Justice" },
  { cn: "有组织犯罪", en: "organized crime", topic: "Crime & Justice" },
  { cn: "犯罪热点", en: "crime hotspot", topic: "Crime & Justice" },
  { cn: "刑事调查", en: "criminal investigation", topic: "Crime & Justice" },
  { cn: "诉诸犯罪", en: "resort to crime", topic: "Crime & Justice" },
  { cn: "从轻情节", en: "extenuating circumstances", topic: "Crime & Justice" },
  { cn: "累犯率", en: "recidivism rate", topic: "Crime & Justice" },
  { cn: "受害者支持", en: "victim support", topic: "Crime & Justice" },
  { cn: "司法改革", en: "judicial reform", topic: "Crime & Justice" },
  { cn: "罚款处罚", en: "financial penalty", topic: "Crime & Justice" },
  { cn: "假释", en: "parole", topic: "Crime & Justice" },
  { cn: "死刑", en: "capital punishment", topic: "Crime & Justice" },
];

const governmentCards: WritingCard[] = [
  { cn: "通过立法", en: "pass legislation", topic: "Government" },
  { cn: "颁布法律", en: "enact legislation", topic: "Government" },
  { cn: "制定政策", en: "make policy", topic: "Government" },
  { cn: "采取措施", en: "take measures", topic: "Government" },
  { cn: "长期战略", en: "long-term strategy", topic: "Government" },
  { cn: "法治原则", en: "rule of law", topic: "Government" },
  { cn: "司法独立", en: "judicial independence", topic: "Government" },
  { cn: "权力分立", en: "separation of powers", topic: "Government" },
  { cn: "社会安全网", en: "social safety net", topic: "Government" },
  { cn: "福利国家", en: "welfare state provision", topic: "Government" },
  { cn: "减贫战略", en: "poverty alleviation strategies", topic: "Government" },
  { cn: "公民参与", en: "civic participation", topic: "Government" },
  { cn: "政治透明度", en: "political transparency", topic: "Government" },
  { cn: "循证决策", en: "evidence-based decision making", topic: "Government" },
  { cn: "财政政策", en: "fiscal policy", topic: "Government" },
  { cn: "公共支出", en: "public expenditure", topic: "Government" },
  { cn: "监管框架", en: "regulatory framework", topic: "Government" },
  { cn: "公众咨询", en: "public consultation", topic: "Government" },
  { cn: "多边合作", en: "multilateral cooperation", topic: "Government" },
  { cn: "问责制", en: "accountability", topic: "Government" },
  { cn: "行政效率", en: "administrative efficiency", topic: "Government" },
  { cn: "政治腐败", en: "political corruption", topic: "Government" },
  { cn: "推行政策", en: "pursue a policy", topic: "Government" },
  { cn: "中央政府", en: "central government", topic: "Government" },
  { cn: "地方政府", en: "local government", topic: "Government" },
  { cn: "政府补贴", en: "government subsidy", topic: "Government" },
  { cn: "国际合作", en: "international cooperation", topic: "Government" },
  { cn: "公共服务", en: "public services", topic: "Government" },
  { cn: "民主治理", en: "democratic governance", topic: "Government" },
  { cn: "政策实施", en: "policy implementation", topic: "Government" },
];

const economyCards: WritingCard[] = [
  { cn: "刺激经济增长", en: "stimulate economic growth", topic: "Economy" },
  { cn: "可持续增长", en: "foster sustainable growth", topic: "Economy" },
  { cn: "吸引外资", en: "attract foreign investment", topic: "Economy" },
  { cn: "提升经济竞争力", en: "enhance economic competitiveness", topic: "Economy" },
  { cn: "经济衰退", en: "economic recession", topic: "Economy" },
  { cn: "收入差距", en: "income disparity", topic: "Economy" },
  { cn: "失业危机", en: "unemployment crisis", topic: "Economy" },
  { cn: "减轻贫困", en: "alleviate poverty", topic: "Economy" },
  { cn: "加剧不平等", en: "exacerbate inequality", topic: "Economy" },
  { cn: "推动经济增长", en: "drive economic growth", topic: "Economy" },
  { cn: "通货膨胀率", en: "inflation rate", topic: "Economy" },
  { cn: "失业率", en: "unemployment rate", topic: "Economy" },
  { cn: "经济多元化", en: "economic diversification", topic: "Economy" },
  { cn: "金融危机", en: "financial crisis", topic: "Economy" },
  { cn: "市场波动", en: "market volatility", topic: "Economy" },
  { cn: "经济下滑", en: "economic downturn", topic: "Economy" },
  { cn: "技能错配", en: "skill mismatch problems", topic: "Economy" },
  { cn: "公共投资", en: "public investment", topic: "Economy" },
  { cn: "贸易自由化", en: "trade liberalization", topic: "Economy" },
  { cn: "创造收入", en: "generate revenue", topic: "Economy" },
  { cn: "生产力增长", en: "productivity growth", topic: "Economy" },
  { cn: "经济结构调整", en: "economic restructuring", topic: "Economy" },
  { cn: "货币政策", en: "monetary policy", topic: "Economy" },
  { cn: "国内生产总值", en: "gross domestic product", topic: "Economy" },
  { cn: "自由贸易协定", en: "free trade agreement", topic: "Economy" },
];

const globalizationCards: WritingCard[] = [
  { cn: "保护文化遗产", en: "preserve cultural heritage", topic: "Globalization & Culture" },
  { cn: "维护文化身份", en: "maintain cultural identity", topic: "Globalization & Culture" },
  { cn: "文化多样性", en: "celebrate cultural diversity", topic: "Globalization & Culture" },
  { cn: "多元文化社会", en: "multicultural societies", topic: "Globalization & Culture" },
  { cn: "跨文化交流", en: "intercultural dialogue", topic: "Globalization & Culture" },
  { cn: "弥合文化差距", en: "bridge cultural gaps", topic: "Globalization & Culture" },
  { cn: "文化统一化", en: "cultural uniformity", topic: "Globalization & Culture" },
  { cn: "本地传统的消失", en: "loss of local traditions", topic: "Globalization & Culture" },
  { cn: "文化帝国主义", en: "cultural imperialism", topic: "Globalization & Culture" },
  { cn: "社会凝聚力", en: "social cohesion", topic: "Globalization & Culture" },
  { cn: "全球供应链", en: "global supply chains", topic: "Globalization & Culture" },
  { cn: "跨国公司", en: "multinational corporations", topic: "Globalization & Culture" },
  { cn: "经济一体化", en: "economic integration process", topic: "Globalization & Culture" },
  { cn: "国际标准", en: "international standards", topic: "Globalization & Culture" },
  { cn: "全球治理机制", en: "global governance mechanisms", topic: "Globalization & Culture" },
  { cn: "传统文化侵蚀", en: "erosion of cultural distinctiveness", topic: "Globalization & Culture" },
  { cn: "同化政策", en: "assimilation policies", topic: "Globalization & Culture" },
  { cn: "文化交流项目", en: "cultural exchange programmes", topic: "Globalization & Culture" },
  { cn: "跨境贸易", en: "cross-border trade", topic: "Globalization & Culture" },
  { cn: "移民浪潮", en: "waves of immigration", topic: "Globalization & Culture" },
  { cn: "全球化影响", en: "impact of globalisation", topic: "Globalization & Culture" },
  { cn: "文化融合", en: "cultural fusion", topic: "Globalization & Culture" },
  { cn: "本地化策略", en: "localisation strategy", topic: "Globalization & Culture" },
  { cn: "跨国合作", en: "transnational collaboration", topic: "Globalization & Culture" },
  { cn: "种族多样性", en: "ethnic diversity", topic: "Globalization & Culture" },
];

const urbanizationCards: WritingCard[] = [
  { cn: "城市蔓延", en: "urban sprawl", topic: "Urbanization" },
  { cn: "城市更新", en: "urban regeneration", topic: "Urbanization" },
  { cn: "公共交通网络", en: "public transportation networks", topic: "Urbanization" },
  { cn: "绿色基础设施", en: "green infrastructure", topic: "Urbanization" },
  { cn: "住房可负担性", en: "housing affordability", topic: "Urbanization" },
  { cn: "交通拥堵", en: "traffic congestion", topic: "Urbanization" },
  { cn: "基础设施投资", en: "infrastructure investment", topic: "Urbanization" },
  { cn: "分区法规", en: "zoning regulations", topic: "Urbanization" },
  { cn: "环境影响评估", en: "environmental impact assessment", topic: "Urbanization" },
  { cn: "农村向城市移民", en: "rural-to-urban migration", topic: "Urbanization" },
  { cn: "空间隔离", en: "spatial segregation", topic: "Urbanization" },
  { cn: "混合用途开发", en: "mixed-use development", topic: "Urbanization" },
  { cn: "以公交为导向的发展", en: "transit-oriented development", topic: "Urbanization" },
  { cn: "废物管理系统", en: "waste management systems", topic: "Urbanization" },
  { cn: "绿地提供", en: "green space provision", topic: "Urbanization" },
  { cn: "城市贫民窟", en: "urban slums", topic: "Urbanization" },
  { cn: "城市规划", en: "urban planning", topic: "Urbanization" },
  { cn: "人口密度", en: "population density", topic: "Urbanization" },
  { cn: "宜居城市", en: "liveable city", topic: "Urbanization" },
  { cn: "智慧城市", en: "smart city", topic: "Urbanization" },
];

const mediaCards: WritingCard[] = [
  { cn: "调查性新闻", en: "investigative journalism", topic: "Media" },
  { cn: "新闻诚信", en: "journalistic integrity", topic: "Media" },
  { cn: "假新闻", en: "fake news", topic: "Media" },
  { cn: "媒体素养", en: "media literacy", topic: "Media" },
  { cn: "社交媒体网红", en: "social media influencer", topic: "Media" },
  { cn: "过滤泡沫", en: "filter bubble", topic: "Media" },
  { cn: "回声室", en: "echo chamber", topic: "Media" },
  { cn: "内容审核", en: "content moderation", topic: "Media" },
  { cn: "算法偏见", en: "algorithmic bias", topic: "Media" },
  { cn: "注意力经济", en: "attention economy", topic: "Media" },
  { cn: "虚假信息", en: "misinformation", topic: "Media" },
  { cn: "审查", en: "censorship", topic: "Media" },
  { cn: "政治偏见", en: "political bias", topic: "Media" },
  { cn: "点击诱饵标题", en: "clickbait headlines", topic: "Media" },
  { cn: "信息素养", en: "information literacy", topic: "Media" },
  { cn: "深度伪造技术", en: "deepfake technology", topic: "Media" },
  { cn: "用户生成内容", en: "user-generated content", topic: "Media" },
  { cn: "宣传", en: "propaganda", topic: "Media" },
  { cn: "媒体集中", en: "media concentration", topic: "Media" },
  { cn: "新闻自由", en: "freedom of the press", topic: "Media" },
  { cn: "公众舆论", en: "public opinion", topic: "Media" },
  { cn: "媒体监管", en: "media regulation", topic: "Media" },
  { cn: "数字新闻", en: "digital journalism", topic: "Media" },
  { cn: "社交媒体平台", en: "social media platform", topic: "Media" },
  { cn: "网络霸凌", en: "online harassment", topic: "Media" },
];

const workCards: WritingCard[] = [
  { cn: "职业发展", en: "career advancement", topic: "Work & Employment" },
  { cn: "工作满意度", en: "job satisfaction", topic: "Work & Employment" },
  { cn: "工作与生活的平衡", en: "work-life balance", topic: "Work & Employment" },
  { cn: "远程就业", en: "remote employment", topic: "Work & Employment" },
  { cn: "零工经济", en: "gig economy participation", topic: "Work & Employment" },
  { cn: "可迁移技能", en: "transferable skills", topic: "Work & Employment" },
  { cn: "员工参与度", en: "employee engagement", topic: "Work & Employment" },
  { cn: "工作取代", en: "workforce displacement", topic: "Work & Employment" },
  { cn: "自动化", en: "automation", topic: "Work & Employment" },
  { cn: "就业稳定性", en: "employment stability", topic: "Work & Employment" },
  { cn: "核心竞争力", en: "core competencies", topic: "Work & Employment" },
  { cn: "倦怠预防", en: "burnout prevention", topic: "Work & Employment" },
  { cn: "弹性排班", en: "flexible scheduling", topic: "Work & Employment" },
  { cn: "绩效管理", en: "performance management systems", topic: "Work & Employment" },
  { cn: "企业文化", en: "corporate culture", topic: "Work & Employment" },
  { cn: "劳动力市场", en: "labour market", topic: "Work & Employment" },
  { cn: "薪资差距", en: "wage gap", topic: "Work & Employment" },
  { cn: "职业再培训", en: "occupational retraining", topic: "Work & Employment" },
  { cn: "在家办公", en: "working from home", topic: "Work & Employment" },
  { cn: "职业规划", en: "career planning", topic: "Work & Employment" },
];

const familyCards: WritingCard[] = [
  { cn: "核心家庭", en: "nuclear family", topic: "Family & Society" },
  { cn: "大家庭", en: "extended family", topic: "Family & Society" },
  { cn: "单亲家庭", en: "single-parent family", topic: "Family & Society" },
  { cn: "代际差距", en: "generational gap", topic: "Family & Society" },
  { cn: "人口老龄化", en: "population aging", topic: "Family & Society" },
  { cn: "社会流动性", en: "social mobility", topic: "Family & Society" },
  { cn: "社会凝聚力", en: "social cohesion", topic: "Family & Society" },
  { cn: "直升机育儿", en: "helicopter parenting", topic: "Family & Society" },
  { cn: "道德发展", en: "moral development", topic: "Family & Society" },
  { cn: "老年人护理", en: "elder care", topic: "Family & Society" },
  { cn: "经济不平等", en: "economic inequality", topic: "Family & Society" },
  { cn: "文化传承", en: "cultural transmission", topic: "Family & Society" },
  { cn: "照顾责任", en: "caregiving responsibilities", topic: "Family & Society" },
  { cn: "屏幕时间", en: "screen time", topic: "Family & Society" },
  { cn: "技术成瘾", en: "technology addiction", topic: "Family & Society" },
  { cn: "家庭结构", en: "family structure", topic: "Family & Society" },
  { cn: "社会规范", en: "social norms", topic: "Family & Society" },
  { cn: "同伴压力", en: "peer pressure", topic: "Family & Society" },
  { cn: "生育率下降", en: "declining birth rate", topic: "Family & Society" },
  { cn: "老龄化社会", en: "ageing society", topic: "Family & Society" },
];

const academicPhrasesCards: WritingCard[] = [
  { cn: "在……中发挥关键作用", en: "play a crucial role in", topic: "Universal Academic Phrases" },
  { cn: "做出突出贡献", en: "make outstanding contributions to", topic: "Universal Academic Phrases" },
  { cn: "提高公众意识", en: "raise awareness", topic: "Universal Academic Phrases" },
  { cn: "直面问题", en: "tackle the issue", topic: "Universal Academic Phrases" },
  { cn: "弥合差距", en: "bridge the gap", topic: "Universal Academic Phrases" },
  { cn: "构成威胁", en: "pose a threat", topic: "Universal Academic Phrases" },
  { cn: "首当其冲", en: "bear the brunt", topic: "Universal Academic Phrases" },
  { cn: "减轻贫困", en: "alleviate poverty", topic: "Universal Academic Phrases" },
  { cn: "加剧不平等", en: "exacerbate inequality", topic: "Universal Academic Phrases" },
  { cn: "营造社区归属感", en: "foster a sense of community", topic: "Universal Academic Phrases" },
  { cn: "执行政策", en: "implement policies", topic: "Universal Academic Phrases" },
  { cn: "减轻影响", en: "mitigate the effects", topic: "Universal Academic Phrases" },
  { cn: "削弱社会凝聚力", en: "undermine social cohesion", topic: "Universal Academic Phrases" },
  { cn: "投资基础设施", en: "invest in infrastructure", topic: "Universal Academic Phrases" },
  { cn: "促进社会流动", en: "promote social mobility", topic: "Universal Academic Phrases" },
  { cn: "施加限制", en: "impose restrictions", topic: "Universal Academic Phrases" },
  { cn: "深远的后果", en: "far-reaching consequences", topic: "Universal Academic Phrases" },
  { cn: "迫切的挑战", en: "pressing challenges", topic: "Universal Academic Phrases" },
  { cn: "具有说服力的论点", en: "there is a compelling case for", topic: "Universal Academic Phrases" },
  { cn: "普遍认为", en: "it is widely held that", topic: "Universal Academic Phrases" },
  { cn: "证据表明", en: "evidence suggests", topic: "Universal Academic Phrases" },
  { cn: "从中获益", en: "reap the benefits", topic: "Universal Academic Phrases" },
  { cn: "关键因素", en: "key factors influencing", topic: "Universal Academic Phrases" },
  { cn: "展开全面调查", en: "launch a full-scale investigation", topic: "Universal Academic Phrases" },
  { cn: "履行职责", en: "fulfil a duty", topic: "Universal Academic Phrases" },
  { cn: "共同努力", en: "make common cause", topic: "Universal Academic Phrases" },
  { cn: "持续的承诺", en: "sustained commitment", topic: "Universal Academic Phrases" },
  { cn: "值得注意的是", en: "it is noteworthy that", topic: "Universal Academic Phrases" },
  { cn: "有充分理由认为", en: "there are strong grounds for believing that", topic: "Universal Academic Phrases" },
  { cn: "不可否认的是", en: "it is undeniable that", topic: "Universal Academic Phrases" },
];

// ─────────────────────────────────────────────
// Task 1 Expressions
// ─────────────────────────────────────────────

const task1IntroCards: WritingCard[] = [
  { cn: "该图表说明了……", en: "The chart illustrates...", topic: "图表描述", example: "The chart illustrates the proportion of energy from different sources. 该图表说明了不同来源的能源占比。" },
  { cn: "该图表显示了……的信息", en: "The graph provides information about...", topic: "图表描述", example: "The graph provides information about population growth in five cities. 该图显示了五座城市人口增长的信息。" },
  { cn: "该饼图展示了……的分布", en: "The pie chart presents the distribution of...", topic: "图表描述", example: "The pie chart presents the distribution of household spending. 该饼图展示了家庭支出的分布。" },
  { cn: "如图所示，……", en: "As shown in the diagram,...", topic: "图表描述", example: "As shown in the diagram, water passes through four stages. 如图所示，水经过四个阶段。" },
];

const task1OverviewCards: WritingCard[] = [
  { cn: "总体而言……", en: "Overall, it is clear that...", topic: "图表描述", example: "Overall, it is clear that car use rose while bus use fell. 总体而言，私家车使用上升而公交下降。" },
  { cn: "总体来看，最显著的特征是……", en: "In general, the most notable feature is...", topic: "图表描述", example: "In general, the most notable feature is the steady rise in imports. 总体来看，最显著的特征是进口的稳步上升。" },
  { cn: "总体而言，有两个主要特征值得关注", en: "Overall, there are two main features worth noting.", topic: "图表描述", example: "Overall, there are two main features worth noting. 总体而言，有两个主要特征值得关注。" },
];

const task1UpwardCards: WritingCard[] = [
  { cn: "上升", en: "rise / rose / risen", topic: "趋势", example: "In the line graph, sales rose from 200 to 500 units. 折线图中，销量从200升至500件。" },
  { cn: "达到峰值", en: "reach a peak", topic: "趋势", example: "In the line graph, the figure reached a peak of 80% in 1990. 折线图中，该数值在1990年达到80%的峰值。" },
  { cn: "显著上升", en: "increase significantly", topic: "趋势", example: "The figure increased significantly between 2000 and 2010. 该数值在2000至2010年间显著上升。" },
  { cn: "稳步增长", en: "grow steadily", topic: "趋势", example: "In the bar chart, exports grew steadily over the decade. 柱状图中，出口在这十年稳步增长。" },
  { cn: "急剧上涨", en: "rise sharply", topic: "趋势", example: "The number of users rose sharply after 2015. 用户数在2015年后急剧上升。" },
];

const task1DownwardCards: WritingCard[] = [
  { cn: "下降", en: "fall / fell / fallen", topic: "趋势", example: "In the line graph, the figure fell from 60% to 20%. 折线图中，该数值从60%降至20%。" },
  { cn: "下滑", en: "decline / declined", topic: "趋势", example: "Coal use declined steadily over the period. 煤炭使用在此期间持续下滑。" },
  { cn: "骤降", en: "plummet / plummeted", topic: "趋势", example: "Prices plummeted after the crisis. 价格在危机后骤降。" },
  { cn: "达到最低点", en: "hit a low of", topic: "趋势", example: "In the line graph, the figure hit a low of 5% in 2008. 折线图中，该数值在2008年触底至5%。" },
  { cn: "显著下降", en: "decrease significantly", topic: "趋势", example: "The proportion decreased significantly in the second half. 该比例在后半段显著下降。" },
];

const task1StabilityCards: WritingCard[] = [
  { cn: "保持稳定", en: "remain stable / remain steady", topic: "趋势", example: "The figure remained stable at around 40% throughout. 该数值始终稳定在约40%。" },
  { cn: "趋于平稳", en: "level off", topic: "趋势", example: "After 2010, the trend levelled off. 2010年后，趋势趋于平稳。" },
  { cn: "保持不变", en: "remain unchanged", topic: "趋势", example: "Rail usage remained unchanged between the two years. 两年间铁路使用保持不变。" },
];

const task1RapidCards: WritingCard[] = [
  { cn: "急剧地", en: "sharply", topic: "趋势", example: "The figure rose sharply in 2005. 该数值在2005年急剧上升。" },
  { cn: "显著地", en: "significantly", topic: "趋势", example: "Output grew significantly over the decade. 产量在这十年显著增长。" },
  { cn: "大幅地", en: "dramatically", topic: "趋势", example: "Prices fell dramatically after 2008. 价格在2008年后大幅下跌。" },
  { cn: "迅速地", en: "rapidly", topic: "趋势", example: "The population grew rapidly in this period. 人口在此期间迅速增长。" },
];

const task1SlowCards: WritingCard[] = [
  { cn: "逐渐地", en: "gradually", topic: "趋势", example: "The figure gradually increased over time. 该数值随时间逐渐上升。" },
  { cn: "平稳地", en: "steadily", topic: "趋势", example: "Demand rose steadily throughout the period. 需求在整个时期平稳上升。" },
  { cn: "轻微地", en: "slightly", topic: "趋势", example: "Sales dipped slightly in 2012. 销量在2012年小幅下降。" },
];

const task1FluctuationCards: WritingCard[] = [
  { cn: "波动", en: "fluctuate / fluctuated", topic: "趋势", example: "In the line graph, prices fluctuated throughout the year. 折线图中，价格全年波动。" },
  { cn: "上下波动", en: "fluctuate between ... and ...", topic: "趋势", example: "The figure fluctuated between 20% and 30%. 该数值在20%到30%之间波动。" },
];

const task1ComparisonCards: WritingCard[] = [
  { cn: "……是……的两倍", en: "... is twice as high as ...", topic: "比较", example: "The figure for London is twice as high as that for Leeds. 伦敦的数值是利兹的两倍。" },
  { cn: "与……相比", en: "compared with / compared to", topic: "比较", example: "Compared with 2000, sales doubled by 2010. 与2000年相比，到2010年销量翻倍。" },
  { cn: "……远高于……", en: "... was far higher than ...", topic: "比较", example: "Spending on housing was far higher than on leisure. 住房支出远高于休闲支出。" },
  { cn: "紧随其后的是……", en: "followed closely by ...", topic: "比较", example: "China ranked first, followed closely by India. 中国排名第一，印度紧随其后。" },
  { cn: "……的差距拉大", en: "the gap between ... widened", topic: "比较", example: "The gap between rich and poor regions widened over time. 贫富地区间的差距随时间拉大。" },
];

const task1ApproximationCards: WritingCard[] = [
  { cn: "大约", en: "approximately / around / about", topic: "数值", example: "Approximately 30% of people cycled to work. 大约30%的人骑车上班。" },
  { cn: "将近", en: "nearly / almost", topic: "数值", example: "Nearly half of the students chose science. 将近一半学生选择了理科。" },
  { cn: "略多于", en: "just over", topic: "数值", example: "Just over a quarter of households owned a car. 略多于四分之一的家庭拥有汽车。" },
];

const task1ProportionCards: WritingCard[] = [
  { cn: "……占……的……%", en: "... accounts for ...% of ...", topic: "比例", example: "Housing accounts for 40% of total spending. 住房占总支出的40%。" },
  { cn: "……的比例为……", en: "the proportion of ... stands at ...", topic: "比例", example: "In 2010, the proportion of renewables stands at 15%. 2010年可再生能源的比例为15%。" },
  { cn: "绝大多数", en: "the vast majority of", topic: "比例", example: "The vast majority of respondents preferred online shopping. 绝大多数受访者更喜欢网购。" },
  { cn: "仅有少数", en: "only a small proportion of", topic: "比例", example: "Only a small proportion of energy came from solar. 仅有少数能源来自太阳能。" },
  { cn: "……占主导地位", en: "... dominates the share", topic: "比例", example: "Coal dominates the share of energy production. 煤炭在能源生产中占主导地位。" },
];

const task1TimeCards: WritingCard[] = [
  { cn: "在……期间", en: "during the period from ... to ...", topic: "时间", example: "During the period from 1990 to 2000, the figure tripled. 在1990到2000年间，该数值翻了三倍。" },
  { cn: "在……年到……年之间", en: "between ... and ...", topic: "时间", example: "Between 2005 and 2015, exports doubled. 在2005到2015年间，出口翻倍。" },
  { cn: "到……为止", en: "by the year ... / up to ...", topic: "时间", example: "By the year 2020, the figure had reached 90%. 到2020年，该数值已达90%。" },
  { cn: "在此期间", en: "over this period / during this time", topic: "时间", example: "Over this period, the trend remained upward. 在此期间，趋势保持上升。" },
];

const task1ProcessCards: WritingCard[] = [
  { cn: "流程从……开始", en: "The process begins with...", topic: "流程", example: "The process begins with the collection of raw materials. 流程从原材料的收集开始。" },
  { cn: "随后，……", en: "This is followed by...", topic: "流程", example: "The beans are dried. This is followed by roasting. 豆子被晾干，随后是烘焙。" },
  { cn: "最后，流程以……结束", en: "Finally, the process ends with...", topic: "流程", example: "Finally, the process ends with packaging and distribution. 最后，流程以包装和配送结束。" },
  { cn: "……被转化为……", en: "... is converted into ...", topic: "流程", example: "The sugar is converted into alcohol during fermentation. 糖在发酵中转化为酒精。" },
  { cn: "整个流程共分……步", en: "The entire process consists of ... stages.", topic: "流程", example: "The entire process consists of six main stages. 整个流程共分六个主要步骤。" },
];

const task1MapCards: WritingCard[] = [
  { cn: "位于……的中央", en: "located in the centre of...", topic: "地图", example: "A new park is located in the centre of the town. 一座新公园位于镇中心。" },
  { cn: "紧邻……", en: "adjacent to...", topic: "地图", example: "The car park is adjacent to the station. 停车场紧邻车站。" },
  { cn: "被拆除", en: "has been demolished", topic: "地图", example: "The old factory has been demolished. 旧工厂已被拆除。" },
  { cn: "被建造", en: "has been constructed / has been built", topic: "地图", example: "A new shopping centre has been built in the north. 北部建起了一座新购物中心。" },
  { cn: "被改建为……", en: "has been converted into...", topic: "地图", example: "The farmland has been converted into housing. 农田已被改建为住宅。" },
  { cn: "两点之间增设了道路", en: "a new road has been built between ... and ...", topic: "地图", example: "A new road has been built between the village and the town. 村庄与城镇之间增设了一条道路。" },
];

const task1ChartCards: WritingCard[] = [
  { cn: "最突出的特征是……", en: "The most striking feature is...", topic: "图表描述", example: "In the bar chart, the most striking feature is the sharp rise in online sales. 柱状图中，最突出的特征是线上销售的急剧上升。" },
  { cn: "值得注意的是……", en: "It is worth noting that...", topic: "图表描述", example: "It is worth noting that, in the line graph, coal consumption fell steadily. 值得注意的是，折线图中煤炭消耗持续下降。" },
  { cn: "相比之下，……", en: "By contrast,...", topic: "图表描述", example: "Tokyo's prices fell. By contrast, the bar chart shows London's prices soared. 相比之下，柱状图显示伦敦房价飙升。" },
  { cn: "从……到……增长了……个百分点", en: "increased by ... percentage points from ... to ...", topic: "图表描述", example: "In the pie chart, the share of renewables increased by 12 percentage points from 8% to 20%. 饼图中，可再生能源占比从8%到20%增长了12个百分点。" },
  { cn: "增长了一倍多", en: "more than doubled", topic: "图表描述", example: "In the bar chart, car ownership more than doubled over the period. 柱状图中，私家车保有量在此期间增长了一倍多。" },
];

// ─────────────────────────────────────────────
// Connectors & Sentence Patterns
// ─────────────────────────────────────────────

const contrastCards: WritingCard[] = [
  {
    cn: "转折：然而（正式）",
    en: "However,",
    topic: "转折",
    example: "The policy was well-intentioned. However, it failed to achieve its goals.",
  },
  {
    cn: "转折：尽管如此，依然（正式）",
    en: "Nevertheless,",
    topic: "转折",
    example: "The evidence was limited. Nevertheless, researchers drew tentative conclusions.",
  },
  {
    cn: "转折：尽管如此（略正式）",
    en: "Nonetheless,",
    topic: "转折",
    example: "Costs were high. Nonetheless, the project was deemed worthwhile.",
  },
  {
    cn: "转折：另一方面",
    en: "On the other hand,",
    topic: "转折",
    example: "Urbanisation brings economic benefits. On the other hand, it can strain public services.",
  },
  {
    cn: "转折：然而（简洁）",
    en: "Yet,",
    topic: "转折",
    example: "Technology has advanced rapidly. Yet, many communities lack access to it.",
  },
  {
    cn: "转折：仍然",
    en: "Still,",
    topic: "转折",
    example: "Critics raised valid concerns. Still, the majority voted in favour.",
  },
  {
    cn: "转折：话虽如此",
    en: "That said,",
    topic: "转折",
    example: "The argument has merit. That said, it overlooks several key factors.",
  },
  {
    cn: "转折：尽管刚才所说的……",
    en: "Having said that,",
    topic: "转折",
    example: "Renewable energy is promising. Having said that, infrastructure investment is still inadequate.",
  },
  {
    cn: "转折：即便如此",
    en: "Even so,",
    topic: "转折",
    example: "Unemployment remains high. Even so, consumer confidence has improved.",
  },
  {
    cn: "转折：即便如此（正式）",
    en: "Be that as it may,",
    topic: "转折",
    example: "The risks are real. Be that as it may, the potential rewards justify the effort.",
  },
];

const concessionCards: WritingCard[] = [
  {
    cn: "让步：虽然……（从句）",
    en: "Although",
    topic: "让步",
    example: "Although crime rates have fallen, public anxiety remains high.",
  },
  {
    cn: "让步：尽管（介词，后接名词/动名词）",
    en: "Despite",
    topic: "让步",
    example: "Despite significant investment, educational outcomes have not improved markedly.",
  },
  {
    cn: "让步：不顾，尽管（介词）",
    en: "In spite of",
    topic: "让步",
    example: "In spite of opposition, the government proceeded with the reforms.",
  },
  {
    cn: "让步：固然……（用于承认对方观点）",
    en: "Granted that",
    topic: "让步",
    example: "Granted that technology creates jobs, it also displaces many workers.",
  },
  {
    cn: "让步：虽然……确实……",
    en: "While it is true that",
    topic: "让步",
    example: "While it is true that social media connects people, it can also spread misinformation.",
  },
  {
    cn: "让步：诚然",
    en: "Admittedly,",
    topic: "让步",
    example: "Admittedly, there are economic benefits to globalisation.",
  },
  {
    cn: "让步：尽管（正式书面）",
    en: "Notwithstanding",
    topic: "让步",
    example: "Notwithstanding its limitations, the study provides valuable insights.",
  },
  {
    cn: "让步：即便……也……",
    en: "Even though",
    topic: "让步",
    example: "Even though the policy was controversial, it yielded positive results.",
  },
];

const additionCards: WritingCard[] = [
  {
    cn: "递进：此外（正式）",
    en: "Furthermore,",
    topic: "递进",
    example: "The programme reduced unemployment. Furthermore, it boosted local economic growth.",
  },
  {
    cn: "递进：而且（正式）",
    en: "Moreover,",
    topic: "递进",
    example: "The policy is cost-effective. Moreover, it has wide public support.",
  },
  {
    cn: "递进：另外，除此之外",
    en: "In addition,",
    topic: "递进",
    example: "Stricter laws are needed. In addition, public awareness campaigns should be launched.",
  },
  {
    cn: "递进：更有甚者",
    en: "What is more,",
    topic: "递进",
    example: "The technology is efficient. What is more, it is environmentally friendly.",
  },
  {
    cn: "递进：除此之外（口语化）",
    en: "Besides,",
    topic: "递进",
    example: "The plan is feasible. Besides, it would create thousands of jobs.",
  },
  {
    cn: "递进：此外（中性）",
    en: "Additionally,",
    topic: "递进",
    example: "The city improved public transport. Additionally, cycling lanes were introduced.",
  },
  {
    cn: "递进：在此之上",
    en: "On top of that,",
    topic: "递进",
    example: "Working hours increased. On top of that, wages remained stagnant.",
  },
  {
    cn: "递进：不仅……而且……",
    en: "Not only ... but also",
    topic: "递进",
    example: "The reform not only reduced costs but also improved service quality.",
  },
];

const causeEffectCards: WritingCard[] = [
  {
    cn: "因果：因此（表结果）",
    en: "Consequently,",
    topic: "因果",
    example: "Demand for skilled workers increased. Consequently, wages rose significantly.",
  },
  {
    cn: "因果：因此，其结果是",
    en: "As a result,",
    topic: "因果",
    example: "The factory closed. As a result, hundreds of workers lost their jobs.",
  },
  {
    cn: "因果：因此（正式）",
    en: "Therefore,",
    topic: "因果",
    example: "Carbon emissions have risen sharply. Therefore, urgent action is required.",
  },
  {
    cn: "因果：因而（简洁）",
    en: "Thus,",
    topic: "因果",
    example: "Resources are limited. Thus, priorities must be established carefully.",
  },
  {
    cn: "因果：由此（最正式）",
    en: "Hence,",
    topic: "因果",
    example: "The data was unreliable. Hence, the conclusions remain open to question.",
  },
  {
    cn: "因果：这导致了……",
    en: "This leads to",
    topic: "因果",
    example: "Poor nutrition in childhood leads to long-term health complications.",
  },
  {
    cn: "因果：由于（后接名词）",
    en: "Owing to",
    topic: "因果",
    example: "Owing to rapid urbanisation, housing shortages have become severe.",
  },
  {
    cn: "因果：由于（后接名词）",
    en: "Due to",
    topic: "因果",
    example: "Due to budget cuts, many social programmes were scaled back.",
  },
  {
    cn: "因果：由于（后接名词/动名词）",
    en: "On account of",
    topic: "因果",
    example: "On account of rising costs, many small businesses have struggled.",
  },
  {
    cn: "因果：因为这个原因",
    en: "For this reason,",
    topic: "因果",
    example: "Pollution levels are dangerously high. For this reason, immediate measures are essential.",
  },
];

const exemplificationCards: WritingCard[] = [
  {
    cn: "举例：例如（最常用）",
    en: "For instance,",
    topic: "举例",
    example: "Many countries have adopted renewable energy. For instance, Denmark generates over 50% of its electricity from wind.",
  },
  {
    cn: "举例：例如（正式）",
    en: "For example,",
    topic: "举例",
    example: "Regular exercise has numerous benefits. For example, it reduces the risk of chronic diseases.",
  },
  {
    cn: "举例：一个典型的例子是……",
    en: "A case in point is",
    topic: "举例",
    example: "A case in point is Singapore, which has successfully integrated technology into its education system.",
  },
  {
    cn: "举例：这由……所体现",
    en: "This is exemplified by",
    topic: "举例",
    example: "The trend is exemplified by the rise of remote working during the pandemic.",
  },
  {
    cn: "举例：为了说明这一点",
    en: "To illustrate,",
    topic: "举例",
    example: "To illustrate, research in Finland shows that play-based learning improves outcomes.",
  },
  {
    cn: "举例：如……（列举）",
    en: "Such as",
    topic: "举例",
    example: "Several factors, such as poverty and lack of education, contribute to crime.",
  },
  {
    cn: "举例：即，也就是说",
    en: "Namely,",
    topic: "举例",
    example: "Two key issues must be addressed, namely, funding and accountability.",
  },
  {
    cn: "举例：尤其是，特别是",
    en: "In particular,",
    topic: "举例",
    example: "Vulnerable groups, in particular elderly people, are most at risk.",
  },
];

const comparisonContrastCards: WritingCard[] = [
  {
    cn: "对比：与此相对",
    en: "In contrast,",
    topic: "对比",
    example: "Urban areas enjoy rapid economic growth. In contrast, rural regions continue to lag behind.",
  },
  {
    cn: "对比：相反地",
    en: "Conversely,",
    topic: "对比",
    example: "Higher taxes can reduce spending. Conversely, tax cuts can stimulate economic activity.",
  },
  {
    cn: "对比：而（连接两个并列句）",
    en: "While",
    topic: "对比",
    example: "While some argue for stricter laws, others favour education-based approaches.",
  },
  {
    cn: "对比：然而，尽管（连接并列从句）",
    en: "Whereas",
    topic: "对比",
    example: "Western countries prioritise individual rights, whereas many Asian societies emphasise collective responsibility.",
  },
  {
    cn: "对比：恰恰相反",
    en: "On the contrary,",
    topic: "对比",
    example: "This is not a minor issue. On the contrary, it represents one of the greatest challenges of our time.",
  },
  {
    cn: "对比：不像……",
    en: "Unlike",
    topic: "对比",
    example: "Unlike traditional media, social media allows for immediate interaction.",
  },
  {
    cn: "对比：与……相比",
    en: "Compared to",
    topic: "对比",
    example: "Compared to previous generations, young people today face greater financial uncertainty.",
  },
  {
    cn: "对比：与此对照",
    en: "By contrast,",
    topic: "对比",
    example: "Men reported higher levels of job satisfaction. By contrast, women cited greater work-related stress.",
  },
];

const conditionCards: WritingCard[] = [
  {
    cn: "条件：只要……就……",
    en: "Provided that",
    topic: "条件",
    example: "The policy will succeed, provided that adequate funding is secured.",
  },
  {
    cn: "条件：只要（口语化）",
    en: "As long as",
    topic: "条件",
    example: "As long as emissions are reduced, the targets remain achievable.",
  },
  {
    cn: "条件：在……条件下",
    en: "On condition that",
    topic: "条件",
    example: "The loan was approved on condition that the company restructured its operations.",
  },
  {
    cn: "条件：除非",
    en: "Unless",
    topic: "条件",
    example: "Progress is unlikely unless governments cooperate at the international level.",
  },
  {
    cn: "条件：万一，如果发生……",
    en: "In the event that",
    topic: "条件",
    example: "In the event that the scheme fails, alternative measures should be prepared.",
  },
  {
    cn: "条件：假设……",
    en: "Assuming that",
    topic: "条件",
    example: "Assuming that investment increases, economic recovery could be swift.",
  },
];

const emphasisCards: WritingCard[] = [
  {
    cn: "强调：的确，确实",
    en: "Indeed,",
    topic: "强调",
    example: "Indeed, climate change represents the most pressing challenge of our era.",
  },
  {
    cn: "强调：事实上",
    en: "In fact,",
    topic: "强调",
    example: "In fact, studies consistently show that early intervention is most effective.",
  },
  {
    cn: "强调：事实上（正式）",
    en: "As a matter of fact,",
    topic: "强调",
    example: "As a matter of fact, the unemployment rate has not declined at all.",
  },
  {
    cn: "强调：特别地，尤其是",
    en: "Particularly,",
    topic: "强调",
    example: "Access to education is important, particularly for girls in developing nations.",
  },
  {
    cn: "强调：尤其是",
    en: "Especially,",
    topic: "强调",
    example: "Mental health services are underfunded, especially in rural areas.",
  },
  {
    cn: "强调：最重要的是",
    en: "Above all,",
    topic: "强调",
    example: "Above all, we must ensure that no child is denied access to quality education.",
  },
  {
    cn: "强调：最重要的是（正式）",
    en: "Most importantly,",
    topic: "强调",
    example: "Most importantly, the policy must address root causes, not just symptoms.",
  },
  {
    cn: "强调：值得注意的是",
    en: "It is worth noting that",
    topic: "强调",
    example: "It is worth noting that the data spans a period of significant economic turbulence.",
  },
];

const conclusionCards: WritingCard[] = [
  {
    cn: "总结：总之，综上所述",
    en: "In conclusion,",
    topic: "总结",
    example: "In conclusion, a multifaceted approach is needed to address these challenges effectively.",
  },
  {
    cn: "总结：总而言之",
    en: "To sum up,",
    topic: "总结",
    example: "To sum up, the benefits of the policy outweigh its potential drawbacks.",
  },
  {
    cn: "总结：综合来看，权衡之下",
    en: "On balance,",
    topic: "总结",
    example: "On balance, I believe that the advantages of remote work outweigh the disadvantages.",
  },
  {
    cn: "总结：综合考虑所有因素",
    en: "All things considered,",
    topic: "总结",
    example: "All things considered, investment in education remains the most effective long-term strategy.",
  },
  {
    cn: "总结：简而言之",
    en: "In summary,",
    topic: "总结",
    example: "In summary, immediate and coordinated global action is the only viable solution.",
  },
  {
    cn: "总结：考虑到一切因素",
    en: "Taking everything into account,",
    topic: "总结",
    example: "Taking everything into account, the evidence strongly supports stricter environmental regulation.",
  },
  {
    cn: "总结：综上所述，得出结论",
    en: "To conclude,",
    topic: "总结",
    example: "To conclude, governments must prioritise public health spending to prevent future crises.",
  },
  {
    cn: "总结：总体而言",
    en: "Overall,",
    topic: "总结",
    example: "Overall, the reforms have yielded mixed results and require further evaluation.",
  },
];

const opinionCards: WritingCard[] = [
  {
    cn: "观点：我认为",
    en: "In my opinion,",
    topic: "观点表达",
    example: "In my opinion, renewable energy should be at the heart of any climate strategy.",
  },
  {
    cn: "观点：从我的角度来看",
    en: "From my perspective,",
    topic: "观点表达",
    example: "From my perspective, education is the most powerful tool for social change.",
  },
  {
    cn: "观点：我主张……",
    en: "I would argue that",
    topic: "观点表达",
    example: "I would argue that the benefits of stricter regulations far outweigh the costs.",
  },
  {
    cn: "观点：在我看来",
    en: "It seems to me that",
    topic: "观点表达",
    example: "It seems to me that the root cause of the problem is economic inequality.",
  },
  {
    cn: "观点：我确信……",
    en: "I am convinced that",
    topic: "观点表达",
    example: "I am convinced that collaboration between the public and private sectors is essential.",
  },
  {
    cn: "观点：我倾向于认为……",
    en: "I tend to believe that",
    topic: "观点表达",
    example: "I tend to believe that prevention is more effective than punishment in reducing crime.",
  },
];

// ─────────────────────────────────────────────
// Sentence Patterns — 句型模板
// 用 [[...]] 标记从句位置，组件渲染时高亮
// ─────────────────────────────────────────────

const sentencePatternCards: WritingCard[] = [
  // ===== 一、名词性从句 =====

  // 宾语从句
  {
    cn: "大多数人认为远程工作能平衡工作与生活",
    en: "Most people think [[that remote work {{improves}} work-life balance]].",
    topic: "宾语从句",
    example: "⚠️ think/believe/argue/claim + that 从句。that 写作中建议保留。improves 三单 -s（主语 remote work 不可数）。",
  },

  // 主语从句
  {
    cn: "学生在课堂上学到的东西影响其未来发展",
    en: "[[What students learn in class]] {{affects}} their future development.",
    topic: "主语从句·What",
    example: "⚠️ What 从句整体做主语 → 谓语必须用三单 affects！❌ What... affect（误用复数）。这是最高频的主谓一致错误。",
  },
  {
    cn: "显而易见的是，气候变化正在加速",
    en: "It {{is}} evident [[that climate change {{is accelerating}}]].",
    topic: "主语从句·It...that",
    example: "⚠️ It is clear/obvious/evident/undeniable + that... 是最安全的主语从句写法。is accelerating 现在进行时。",
  },

  // ===== 二、定语从句 =====
  {
    cn: "价格低廉的产品更吸引消费者",
    en: "Products [[which {{are}} cheap]] {{attract}} more buyers.",
    topic: "定语从句·限制性",
    example: "⚠️ 修饰物用 which/that，修饰人用 who。限制性从句不加逗号。Products 复数 → are/attract 不加 -s。",
  },
  {
    cn: "网购十分便捷，如今已经普及",
    en: "Online shopping, [[which {{is}} very convenient]], {{has}} become popular.",
    topic: "定语从句·非限制性",
    example: "⚠️ 非限制性（两个逗号夹住）= 补充信息。只能用 which，❌ 不能用 that。shopping 不可数 → is/has。",
  },

  // ===== 三、状语从句 =====
  {
    cn: "人们选择公共交通，因为它更加环保",
    en: "People {{choose}} public transport [[because it {{is}} environmentally friendly]].",
    topic: "状语从句·原因",
    example: "⚠️ because + 从句 / because of + 名词短语。❌ because of it is...（of 后不接句子）。People 复数 → choose；it 三单 → is。",
  },
  {
    cn: "尽管数码工具很实用，也会带来一些问题",
    en: "[[Although digital tools {{are}} useful]], they also {{cause}} problems.",
    topic: "状语从句·让步",
    example: "⚠️ although 和 but 不能连用！❌ Although..., but...（中式英语）。tools 复数 → are/cause 不加 -s。",
  },
  {
    cn: "如果政府加大投入，公共服务会变得更好",
    en: "[[If governments {{invest}} more]], public services {{will become}} better.",
    topic: "状语从句·条件",
    example: "⚠️ if 从句用一般现在时 invest（❌ will invest），主句用 will + 动词原形 become。",
  },
  {
    cn: "制定规则是为了让人们安居乐业",
    en: "Rules {{are}} set [[so that people {{can}} live in peace]].",
    topic: "状语从句·目的",
    example: "⚠️ so that（目的）vs so...that（结果），别混淆。Rules 复数 → are（被动语态）。can + 动词原形 live。",
  },

  // ===== 四、并列双从句组合（6.5分主力，最稳） =====
  {
    cn: "很多家长认为课外班有助于进步，尽管会占用课余时间",
    en: "Many parents {{believe}} [[that after-school classes {{help}} kids progress]], [[although they {{take}} up children's free time]].",
    topic: "组合·宾语+让步",
    example: "⚠️ 1 主句 + 2 从句，互不嵌套，最安全的复合句。parents/classes/they 都是复数 → 动词不加 -s。",
  },
  {
    cn: "提供网课的应用很受欢迎，因为它们操作简单",
    en: "Apps [[which {{provide}} online courses]] {{are}} popular [[because they {{are}} easy to use]].",
    topic: "组合·定语+原因",
    example: "⚠️ Apps 复数 → provide/are 不加 -s。定语从句修饰主语 + 原因从句解释为什么。",
  },
];

// ─────────────────────────────────────────────
// Assemble all decks
// ─────────────────────────────────────────────

export const writingDecks: Deck[] = [
  {
    id: "task2-collocations",
    name: "Task 2 高频搭配",
    icon: "✍️",
    cards: [
      ...educationCards,
      ...environmentCards,
      ...technologyCards,
      ...healthCards,
      ...crimeCards,
      ...governmentCards,
      ...economyCards,
      ...globalizationCards,
      ...urbanizationCards,
      ...mediaCards,
      ...workCards,
      ...familyCards,
      ...academicPhrasesCards,
    ],
  },
  {
    id: "task1-expressions",
    name: "Task 1 图表表达",
    icon: "📊",
    cards: [
      ...task1IntroCards,
      ...task1OverviewCards,
      ...task1UpwardCards,
      ...task1DownwardCards,
      ...task1StabilityCards,
      ...task1RapidCards,
      ...task1SlowCards,
      ...task1FluctuationCards,
      ...task1ComparisonCards,
      ...task1ApproximationCards,
      ...task1ProportionCards,
      ...task1TimeCards,
      ...task1ProcessCards,
      ...task1MapCards,
      ...task1ChartCards,
    ],
  },
  {
    id: "connectors-patterns",
    name: "连接词与句型",
    icon: "🔗",
    cards: [
      ...contrastCards,
      ...concessionCards,
      ...additionCards,
      ...causeEffectCards,
      ...exemplificationCards,
      ...comparisonContrastCards,
      ...conditionCards,
      ...emphasisCards,
      ...conclusionCards,
      ...opinionCards,
    ],
  },
  {
    id: "sentence-patterns",
    name: "句型模板",
    icon: "📐",
    cards: sentencePatternCards,
  },
];
