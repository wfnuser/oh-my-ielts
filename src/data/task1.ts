import type { Deck, WritingCard } from './writing';

// ─────────────────────────────────────────────
// IELTS Task 1 小作文 — 句型模板
// 来源：「Simon 雅思小作文9分模板」「雅思小作文80类关键句型」
// cn = 中文释义（可据此回想英文）；en = 句型模板（[ ] 为待替换内容）；
// example = 一个填好的例句（英文 + 中文）。一张卡 = 一个句型。
// ─────────────────────────────────────────────

const cards: WritingCard[] = [
  // ===== 开头段：图表描述 =====
  // 柱状图
  {
    cn: "【柱状图·开头】该柱状图展示了[变量]在[时间段/分类]上从[起始点]到[结束点]的变化趋势。",
    en: "The bar chart illustrates the trends in [变量] across [时间段/分类] from [起始点] to [结束点].",
    topic: "开头段",
    example: "The bar chart illustrates the trends in mobile phone sales across four regions from 2010 to 2020. 该柱状图展示了四个地区手机销量在2010至2020年间的趋势。",
  },
  {
    cn: "【柱状图·开头】该柱状图揭示了[主题]的趋势。（揭示=shows/depicts/presents）",
    en: "The bar chart reveals the trends in [主题].",
    topic: "开头段",
    example: "The bar chart reveals the trends in household energy consumption. 该柱状图揭示了家庭能源消耗的趋势。",
  },
  {
    cn: "【柱状图·开头】柱状图中的变化可归因于[原因]。",
    en: "The variations in the bar graph can be attributed to [原因].",
    topic: "开头段",
    example: "The variations in the bar graph can be attributed to seasonal demand. 柱状图中的变化可归因于季节性需求。",
  },
  // 表格
  {
    cn: "【表格·开头】该表格总结了与[主题]相关的关键数据，从[具体指标]角度比较了[不同分类/时间段]。",
    en: "The table summarizes the key statistics related to [主题], comparing [不同分类/时间段] in terms of [具体指标].",
    topic: "开头段",
    example: "The table summarizes the key statistics related to tourism, comparing five countries in terms of annual visitor numbers. 该表格总结了与旅游业相关的关键数据，从年游客量角度比较了五个国家。",
  },
  {
    cn: "【表格·开头】从表格中我们可以清楚地看到[主要发现]。",
    en: "From the table, we can clearly see that [主要发现].",
    topic: "开头段",
    example: "From the table, we can clearly see that car ownership rose steadily in every region. 从表格中我们可以清楚地看到各地区私家车保有量稳步上升。",
  },
  {
    cn: "【表格·开头】该表格展示了[主题]的数量在[起始]到[结束]期间的变化。",
    en: "The table shows the changes in the number of [主题] over the period from [起始] to [结束].",
    topic: "开头段",
    example: "The table shows the changes in the number of international students over the period from 2000 to 2015. 该表格展示了国际学生数量在2000至2015年间的变化。",
  },
  // 饼状图
  {
    cn: "【饼状图·开头】该饼状图描述了[主题]在[特定环境/年份]中各类别的占比分布。",
    en: "The pie chart depicts the distribution of [主题] among various categories in [特定环境/年份].",
    topic: "开头段",
    example: "The pie chart depicts the distribution of household spending among various categories in 2019. 该饼状图描述了2019年家庭支出在各类别中的占比分布。",
  },
  {
    cn: "【饼状图·开头】从上面的饼状图可以清楚地看出[主要发现]。",
    en: "It is clearly evident from the pie chart(s) above that [主要发现].",
    topic: "开头段",
    example: "It is clearly evident from the pie charts above that recycling rates differ greatly between the two countries. 从上面的饼状图可以清楚地看出两国的回收率差异巨大。",
  },
  // 折线图
  {
    cn: "【折线图·开头】该折线图追踪了[变量]随时间的演变，时间跨度从[起始年份]到[结束年份]。",
    en: "The line graph traces the evolution of [变量] over time, spanning from [起始年份] to [结束年份].",
    topic: "开头段",
    example: "The line graph traces the evolution of average temperatures over time, spanning from 1900 to 2000. 该折线图追踪了平均气温随时间的演变，时间跨度从1900到2000年。",
  },
  {
    cn: "【折线图·开头】该折线图展示了与[主题]相关的一些有趣趋势。",
    en: "The line graph shows some interesting trends related to [主题].",
    topic: "开头段",
    example: "The line graph shows some interesting trends related to public transport usage. 该折线图展示了与公共交通使用相关的一些有趣趋势。",
  },
  // 流程图
  {
    cn: "【流程图·开头】该流程图概述了[主题]过程中从[起始点]到[终点]的各个步骤顺序。",
    en: "The flow chart outlines the sequential steps involved in the process of [主题], from [起始点] to [终点].",
    topic: "开头段",
    example: "The flow chart outlines the sequential steps involved in the process of cement production, from raw materials to packaging. 该流程图概述了水泥生产过程中从原材料到包装的各个步骤。",
  },
  {
    cn: "【流程图·开头】整个过程可分为[数字]个阶段。",
    en: "The whole procedure can be divided into [数字] stages.",
    topic: "开头段",
    example: "The whole procedure can be divided into five main stages. 整个过程可分为五个主要阶段。",
  },
  {
    cn: "【流程图·开头】该图展示了[X]的生产过程，详细呈现了所涉及的原材料与设施。",
    en: "The provided image illustrates the [X] process, detailing the raw materials and facilities involved.",
    topic: "开头段",
    example: "The provided image illustrates the ethanol production process, detailing the raw materials and facilities involved. 该图展示了乙醇的生产过程，详细呈现了所涉及的原材料与设施。",
  },
  {
    cn: "【通用·开头】该图展示了[主题]，重点突出[侧重点]。",
    en: "The provided chart illustrates [主题], with a focus on [侧重点].",
    topic: "开头段",
    example: "The provided chart illustrates the types of dance classes attended by young people, with a focus on age-related preferences. 该图展示了年轻人参加的舞蹈课类型，重点突出与年龄相关的偏好。",
  },
  // 地图
  {
    cn: "【地图·开头】这些地图展示了[地名]从[开始时间]到[结束时间]的变化。",
    en: "The maps show changes in [地名] from [开始时间] to [结束时间].",
    topic: "开头段",
    example: "The maps show changes in the village of Chorleywood from 1868 to 1994. 这些地图展示了Chorleywood村从1868到1994年的变化。",
  },
  {
    cn: "【地图·开头】该地图提供了有关[地点/内容]的信息。（提供=gives/offers/provides）",
    en: "The map gives information about [地点/内容].",
    topic: "开头段",
    example: "The map gives information about two possible sites for a new supermarket. 该地图提供了有关一座新超市两处选址的信息。",
  },

  // ===== 主体段：分图表展开 =====
  {
    cn: "【柱状图·主体】一个显著的趋势表现为[上升/下降/波动]；具体而言，[类别/年份]从[初始值]急剧增长/下降至[最终值]。",
    en: "A notable trend emerges in the form of [上升/下降/波动]. Specifically, [类别/年份] experienced a sharp increase/decrease from [初始值] to [最终值].",
    topic: "主体段",
    example: "A notable trend emerges in the form of a steady rise. Specifically, online sales experienced a sharp increase from 5% to 35%. 一个显著趋势是稳步上升；具体而言，线上销售从5%急剧增长到35%。",
  },
  {
    cn: "【饼状图·主体】占比最大的是[最大份额类别]，约占总数的[百分比]%；相比之下，[最小份额类别]占比最小，仅为[百分比]%。",
    en: "The most prominent segment is [最大份额类别], accounting for approximately [百分比]% of the total. In contrast, [最小份额类别] holds the smallest slice, merely [百分比]%.",
    topic: "主体段",
    example: "The most prominent segment is housing, accounting for approximately 40% of the total. In contrast, leisure holds the smallest slice, merely 5%. 占比最大的是住房，约占总数的40%；相比之下，休闲占比最小，仅为5%。",
  },
  {
    cn: "【折线图·主体】整个时期呈平稳/波动趋势；值得注意的是，[具体年份]是一个转折点，趋势由[上升/下降]转为[下降/上升]。",
    en: "A steady/fluctuating trend can be observed throughout the period. Notably, [具体年份] marks a turning point, where the trend reverses from [上升/下降] to [下降/上升].",
    topic: "主体段",
    example: "A fluctuating trend can be observed throughout the period. Notably, 1995 marks a turning point, where the trend reverses from rising to falling. 整个时期呈波动趋势；值得注意的是，1995年是转折点，趋势由上升转为下降。",
  },
  {
    cn: "【表格·主体】仔细观察表格可发现，[分类A]在[指标]上持续优于[分类B]，平均值为[数值]，而后者为[数值]。",
    en: "A close examination of the table reveals that [分类A] consistently outperforms [分类B] in terms of [指标], with an average of [数值] compared to [数值].",
    topic: "主体段",
    example: "A close examination of the table reveals that London consistently outperforms other cities in terms of cycling commuters, with an average of 90,000 compared to 6,000. 仔细观察可发现，伦敦在骑行通勤者数量上持续领先，平均9万，而其他城市为6千。",
  },
  {
    cn: "【流程图·主体】该过程始于[第一步]，紧接着是[第二步]；值得注意的是，[关键节点]是关键转折，流程在此分为[不同路径]。",
    en: "The process begins with [第一步], which is followed by [第二步]. Notably, [关键转折点] represents a crucial juncture, where the flow diverges into [不同路径].",
    topic: "主体段",
    example: "The process begins with harvesting, which is followed by drying. Notably, fermentation represents a crucial juncture, where the flow diverges into two branches. 该过程始于收割，紧接着是干燥；值得注意的是，发酵是关键转折，流程在此分为两条支路。",
  },
  {
    cn: "【地图·主体】最初，[地名]有[特定特征]；然而，到[结束时间]时，它出现了[特定变化]和[另一个变化]。",
    en: "Initially, [地名] featured [特定特征]. However, by [结束时间], it saw [特定变化] and [另一个变化].",
    topic: "主体段",
    example: "Initially, the town featured open farmland and a few houses. However, by 2010, it saw a new shopping centre and a ring road. 最初，该镇有开阔农田和几栋房屋；然而到2010年，它出现了新购物中心和一条环路。",
  },
  {
    cn: "【流程图·主体】[原料]经过[预处理]阶段，在此被[切割并研磨]成[产物]。",
    en: "[原料] undergoes a [pre-processing] stage, where it is [cut and ground] into [产物].",
    topic: "主体段",
    example: "The organic material undergoes a pre-processing stage, where it is cut and ground into cellulose. 有机原料经过预处理阶段，在此被切割并研磨成纤维素。",
  },
  {
    cn: "【折线/表格·主体】[数值]在所有[三]年中始终维持在[X到Y]之间。",
    en: "[数值] stayed within [X to Y] across all [三] years.",
    topic: "主体段",
    example: "The figure stayed within 15 to 25 million across all three years. 该数字在所有三年中始终维持在1500万到2500万之间。",
  },

  // ===== 结尾段：总结 =====
  {
    cn: "【柱状图·结尾】总之，该柱状图清晰描绘了[变量]的动态变化，凸显不同时间段/类别间的差异。",
    en: "In conclusion, the bar chart clearly depicts the dynamic changes in [变量], emphasizing the variability across different time periods/categories.",
    topic: "结尾段",
    example: "In conclusion, the bar chart clearly depicts the dynamic changes in energy use, emphasizing the variability across different categories. 总之，该柱状图清晰描绘了能源使用的动态变化，凸显不同类别间的差异。",
  },
  {
    cn: "【饼状图·结尾】总体而言，该饼状图凸显了[最大份额类别]的主导地位，以及各类别占比间的差距。",
    en: "Overall, the pie chart underscores the dominance of [最大份额类别] and the disparity in proportions among different categories.",
    topic: "结尾段",
    example: "Overall, the pie chart underscores the dominance of fossil fuels and the disparity in proportions among different energy sources. 总体而言，该饼状图凸显了化石燃料的主导地位，以及各能源占比间的差距。",
  },
  {
    cn: "【折线图·结尾】该折线图全面概述了[变量]随时间的演变，揭示其轨迹中的延续与变化。",
    en: "The line graph provides a comprehensive overview of the temporal evolution of [变量], revealing both continuity and changes in its trajectory.",
    topic: "结尾段",
    example: "The line graph provides a comprehensive overview of the temporal evolution of birth rates, revealing both continuity and changes in its trajectory. 该折线图全面概述了出生率随时间的演变，揭示其轨迹中的延续与变化。",
  },
  {
    cn: "【表格·结尾】总而言之，该表格详细分解了[主题]，凸显不同类别间的差异与共性。",
    en: "In summary, the table presents a detailed breakdown of [主题], highlighting the disparities and similarities among different categories.",
    topic: "结尾段",
    example: "In summary, the table presents a detailed breakdown of phone feature usage, highlighting the disparities and similarities among different years. 总而言之，该表格详细分解了手机功能的使用，凸显不同年份间的差异与共性。",
  },
  {
    cn: "【流程图·结尾】最终，该流程图清晰直观地呈现了[主题]过程中错综复杂的步骤与决策节点。",
    en: "Ultimately, the flow chart provides a clear visual representation of the intricate steps and decision points inherent in the [主题] process.",
    topic: "结尾段",
    example: "Ultimately, the flow chart provides a clear visual representation of the intricate steps and decision points inherent in the recycling process. 最终，该流程图清晰直观地呈现了回收过程中错综复杂的步骤与决策节点。",
  },
  {
    cn: "【地图·结尾】总之，[地名]经历了深刻发展，其中最显著的变化是[主要变化]。",
    en: "In summary, [地名] has experienced profound developments. The most striking changes are [主要变化].",
    topic: "结尾段",
    example: "In summary, the village has experienced profound developments. The most striking changes are the loss of farmland and the growth of housing. 总之，该村经历了深刻发展，其中最显著的变化是农田消失与住宅增长。",
  },

  // ===== 比较句型：比较数据 =====
  {
    cn: "【比较】比较这些图表时可明显看出[对比发现]。",
    en: "It is evident when comparing these graphs that [对比发现].",
    topic: "比较句型",
    example: "It is evident when comparing these graphs that car use grew while bus use declined. 比较这些图表时可明显看出私家车使用增长而公交使用下降。",
  },
  {
    cn: "【比较】与[B]相比，[A][描述]。（=compared to / in comparison with）",
    en: "Compared with [B], [A] [描述].",
    topic: "比较句型",
    example: "Compared with 2000, the figure in 2020 nearly doubled. 与2000年相比，2020年的数字几乎翻了一番。",
  },
  {
    cn: "【比较】[A]的百分比显著高于/低于[B]，尤其是在[部分]。",
    en: "The percentage of [A] is significantly higher/lower than that of [B], particularly in [部分].",
    topic: "比较句型",
    example: "The percentage of women is significantly higher than that of men, particularly in part-time roles. 女性的比例显著高于男性，尤其是在兼职岗位上。",
  },
  {
    cn: "【比较】[A]的百分比分别以a%和b%超过[B]。（超过=overtakes/exceeds/outstrips）",
    en: "The percentage of [A] surpasses that of [B] by a% and b% respectively.",
    topic: "比较句型",
    example: "The percentage of online shoppers surpasses that of in-store shoppers by 12% and 18% respectively. 网购者的比例分别以12%和18%超过实体店购物者。",
  },
  {
    cn: "【比较】[A]的百分比比[B]略高/略低。",
    en: "The percentage of [A] is slightly larger/smaller than that of [B].",
    topic: "比较句型",
    example: "The percentage of recycled waste is slightly larger than that of landfill waste. 回收垃圾的比例比填埋垃圾略高。",
  },
  {
    cn: "【比较】[A]的百分比比[年份/B]高出[三]倍。",
    en: "The percentage of [A] is [three] times higher than that in [年份/B].",
    topic: "比较句型",
    example: "The percentage of car owners is three times higher than that in 1990. 私家车拥有者的比例比1990年高出三倍。",
  },
  {
    cn: "【比较】[A]的百分比比[年份/B]高/低[50]%。",
    en: "The percentage of [A] is [50]% higher/lower than that in [年份/B].",
    topic: "比较句型",
    example: "The percentage of renewable energy is 50% higher than that in 1995. 可再生能源的比例比1995年高出50%。",
  },
  {
    cn: "【比较】[A]与[B]的不同之处在于[原因]。",
    en: "[A] differs from [B] in that [原因].",
    topic: "比较句型",
    example: "Site A differs from Site B in that it lies outside the town centre. A地块与B地块的不同之处在于它位于市中心之外。",
  },
  {
    cn: "【比较】[A]与[B]之间的差别在于[方面]。",
    en: "The difference between [A] and [B] lies in [方面].",
    topic: "比较句型",
    example: "The difference between the two years lies in the sharp rise of imports. 两年之间的差别在于进口的急剧上升。",
  },
  {
    cn: "【比较】[A]与[B]之间区别不大。",
    en: "There is not a great deal of difference between [A] and [B].",
    topic: "比较句型",
    example: "There is not a great deal of difference between the male and female figures. 男性与女性的数字之间区别不大。",
  },
  {
    cn: "【比较】[A]在[方面]上与[B]相似。",
    en: "[A] is similar to [B] in terms of [方面].",
    topic: "比较句型",
    example: "France is similar to Germany in terms of overall energy consumption. 法国在总体能源消耗上与德国相似。",
  },
  {
    cn: "【比较】[A]与[B]有许多共同之处。",
    en: "[A] and [B] have a lot in common.",
    topic: "比较句型",
    example: "The two charts have a lot in common in their overall upward trend. 这两张图在总体上升趋势上有许多共同之处。",
  },
  {
    cn: "【比较】[A]与[B]数值相等。",
    en: "[A] and [B] are the same / are equal.",
    topic: "比较句型",
    example: "The figures for 2005 and 2010 are exactly the same. 2005年和2010年的数字完全相等。",
  },
];

export const task1Decks: Deck[] = [
  {
    id: "task1-templates",
    name: "小作文句型模板",
    icon: "📈",
    cards,
  },
];
