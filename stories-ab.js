/* 她说没事 v7 · 镜头坐标 + 故事 1《展览迟到》& 故事 2《消息停在 21:14》
   升级：6 幕长剧情、每幕 5–6 个逼真选项（含潜台词试探、情绪反复、误读线索干扰项）、
   无“正确答案高亮”、更高难度与真实细腻度。 */
window.GAME_MEDIA = {
  momentsCover: 'assets/moments_cover.jpg',
  bonusVideos: {
    pc: {
      id: 'pc',
      label: '横屏电影版（PC）',
      shortLabel: '横屏版 16:9',
      src: 'assets/ending_100_pc.mp4',
      poster: 'assets/moments_cover.jpg',
      aspect: 'landscape',
      title: '《后来，她穿上白纱》· 横屏电影版',
      subtitle: '好感度 90%+ 奖励视频 · 16:9 宽画幅',
    },
    mobile: {
      id: 'mobile',
      label: '竖屏近景版（手机）',
      shortLabel: '竖屏版 9:16',
      src: 'assets/ending_100_mobile.mp4',
      poster: 'assets/p14.webp',
      aspect: 'portrait',
      title: '《后来，她穿上白纱》· 竖屏近景版',
      subtitle: '好感度 90%+ 奖励视频 · 9:16 竖画幅',
    },
  },
  shots: {
    1:  { p: [48, 40], l: [52, 45], ap: [86, 48], al: [84, 48] },
    2:  { p: [39, 41], l: [35, 39], ap: [86, 48], al: [82, 46] },
    3:  { p: [45, 43], l: [39, 51], ap: [86, 48], al: [84, 48] },
    4:  { p: [50, 38], l: [52, 48], ap: [14, 48], al: [14, 48] },
    5:  { p: [50, 43], l: [53, 47], ap: [88, 48], al: [86, 48] },
    6:  { p: [48, 42], l: [51, 61], ap: [14, 52], al: [14, 54] },
    7:  { p: [40, 56], l: [42, 54], ap: [88, 48], al: [86, 48] },
    8:  { p: [46, 40], l: [43, 40], ap: [88, 46], al: [86, 46] },
    9:  { p: [73, 33], l: [67, 44], ap: [16, 46], al: [18, 46] },
    10: { p: [55, 38], l: [51, 61], ap: [14, 48], al: [16, 48] },
    11: { p: [53, 52], l: [52, 52], ap: [14, 50], al: [14, 50] },
    12: { p: [53, 39], l: [54, 43], ap: [88, 44], al: [86, 44] },
    13: { p: [43, 41], l: [39, 48], ap: [88, 45], al: [84, 45] },
    14: { p: [38, 38], l: [41, 52], ap: [86, 52], al: [84, 52] },
    15: { p: [51, 46], l: [53, 49], ap: [14, 50], al: [14, 50] },
    16: { p: [49, 46], l: [53, 55], ap: [92, 48], al: [88, 52] },
  },
};

window.CHARACTERS = [
  {
    id: 'zhixia',
    name: '林知夏',
    major: '视觉传达',
    tagline: '外柔内倔，习惯把委屈藏起来',
    avatar: 'assets/avatar_zhixia.jpg',
    intro: '第 1 至 5 章为校园日常，全部开放、可自由挑选；走完前五章后，毕业后的终章《后来》才会为你解锁。',
    traits: [
      { k: '性格', v: '外柔内倔，受委屈时第一反应是说“没事”' },
      { k: '软肋', v: '不怕等，最怕被敷衍、怕自己的期待显得多余' },
      { k: '偏好', v: '草莓牛奶、素净淡绿洋桔梗，以及认真听她说话' },
    ],
  },
];

window.STORIES = window.STORIES || [];

/* ============================================================================
   故事 1 · 展览迟到（展厅门口 1 / 校园便利店 2 / 艺术楼画室走廊 5）
   ============================================================================ */
window.STORIES.push({
  id: 'A',
  order: 1,
  stageTag: '大二秋 · 校园',
  title: '展览迟到',
  surface: '答应去看她的课程作品展，你迟到了整整 70 分钟。',
  mins: '约 16 分钟',
  intro: '晚上 8:40。展览七点半就开始了。你一路跑向艺术楼，手机屏幕上停着她二十五分钟前发来的最后两个字：“算了”。',
  startClock: 20 * 60 + 40,
  startMoney: 120,
  startActions: 6,
  battery: 68,
  mainScene: 'gallery',
  endingPhoto: 1,
  rainAtAct6: true,
  acts: {
    1: { full: '第一幕 · 僵局',         short: '第一幕', minClock: 20 * 60 + 40 },
    2: { full: '第二幕 · 言外之意',     short: '第二幕', minClock: 20 * 60 + 44 },
    3: { full: '第三幕 · 堵车的谎言',   short: '第三幕', minClock: 20 * 60 + 48 },
    4: { full: '第四幕 · 情绪的回潮',   short: '第四幕', minClock: 20 * 60 + 51 },
    5: { full: '第五幕 · 说中心结',     short: '第五幕', minClock: 20 * 60 + 54 },
    6: { full: '第六幕 · 起雨了',       short: '第六幕', minClock: 20 * 60 + 57 },
  },
  prefs: [
    '不吃香菜',
    '不爱喝咖啡，不开心时最喜欢便利店的草莓牛奶',
    '比起昂贵的礼物，更在意你有没有把她放在心上',
  ],
  clues: {
    poster:       '展览海报：第一排印着“林知夏 · 《下雨天的便利店》”，右上角贴着优秀作业红星——这是她第一次公开参展。',
    guestbook:    '木质签到台：签到本第一页整页空着，夹着字迹娟秀的便利贴“留给某人”，边角被手指摩挲得起了皱。',
    painting:     '玻璃门里的画：《下雨天的便利店》画的是雨夜玻璃窗内两个躲雨的背影和两瓶草莓牛奶——那是你们第一次认识的雨夜。',
    susu:         '室友苏苏说：她紧张了一整天，一直站在门口等你，而且刚才看完朋友圈脸色一下子就垮了。',
    moment:       '19:50 她的朋友圈：一张没有配文字的空荡荡展厅门口照片，角落露出米白针织开衫的一角。',
    zhouMoment:   '19:42 学长老周的朋友圈：东门烤串摊合照里拍到了正在帮他改图顺便撸串的你——你根本不是一直堵在路上！',
    rainForecast: '便利店门口小黑板：今夜有小雨，透明长柄伞 ¥25。',
    graceTime:    '班长陈远说：刚才导师夸她的画有感情，问画里的人来了没；保安大叔答应把锁门时间宽限十分钟。',
  },
  items: {
    milk:      { name: '草莓牛奶',           price: 6,  kind: 'warm', desc: '便利店最后一瓶，冰凉微甜' },
    umbrella:  { name: '透明长柄伞',         price: 25, kind: 'care', desc: '伞面够大，足够遮住两个人' },
    chocolate: { name: '进口松露巧克力礼盒', price: 88, kind: 'trap', desc: '包装精致，但甜度很高' },
  },
  places: [
    { id: 'gallery',  name: '展厅门口',       note: '林知夏在这里等你', cost: 1 },
    { id: 'store',    name: '校园便利店',     note: '步行 3 分钟 · 饮品与雨具', cost: 1 },
    { id: 'corridor', name: '艺术楼画室走廊', note: '步行 2 分钟 · 班长还在收展', cost: 1 },
  ],
  scenes: {
    gallery: {
      name: '展厅门口', photo: 1, hasHeroine: true,
      opening: [
        { who: '', text: '晚上 8:40。展览七点半就开始了。你一路跑上艺术楼台阶，展厅里的人已经散得差不多。' },
        { who: '', text: '暖黄的灯光从半掩的玻璃门里漏出来。她一个人站在门口的风里，米白针织开衫被吹起一角，手里攥着对折的展览手册。' },
        { who: '林知夏', text: '……你来了。', expr: 'cold' },
      ],
      returnLine: '你回到展厅门口。晚风比刚才又凉了一些，她还站在那盏路灯下面。',
      hotspots: [
        { id: 'poster', x: 24, y: 31, label: '展览海报架', clue: 'poster',
          lines: [
            { who: '', text: '展厅门口立着一块白色海报架。最显眼的第一排印着：“林知夏 · 《下雨天的便利店》”。' },
            { who: '', text: '右上角贴着一枚手绘小红星，写着“优秀作业”。这是她大学以来第一次有作品公开展出。' },
          ] },
        { id: 'painting', x: 52, y: 26, label: '玻璃门里的画', clue: 'painting',
          lines: [
            { who: '', text: '透过半掩的玻璃门，你能看见展位最前排那幅装裱好的画。' },
            { who: '', text: '深蓝色的雨夜，便利店亮着暖黄的灯，玻璃窗里是两个并排躲雨的背影，和桌上的两瓶草莓牛奶。' },
            { who: '', text: '……你突然认出来了。那是大二刚开学，你们第一次一起避雨的那个晚上。' },
          ] },
        { id: 'guestbook', x: 78, y: 38, label: '木质签到台', clue: 'guestbook',
          lines: [
            { who: '', text: '木质签到台上的观众留言本已经写了好几页，唯独第一页整整一页空着。' },
            { who: '', text: '页脚夹着一张淡黄色便利贴，上面是她的字迹：“留给某人”。纸角已经被手指摩挲得微微起皱。' },
          ] },
      ],
    },
    store: {
      name: '校园便利店', photo: 2, hasHeroine: false, away: true,
      firstLine: '校园便利店里很安静，冷柜发出轻微的嗡嗡声。点一点画面或下方的物件看看能带什么回去。',
      returnLine: '你再次走进便利店。',
      hotspots: [
        { id: 'cooler', x: 24, y: 32, label: '饮料冷柜',
          lines: [
            { who: '', text: '冷柜第二层空了一大半，最里头孤零零剩着最后一瓶粉色瓶身的草莓牛奶。' },
            { who: '', text: '她以前说过，不开心的时候喝这个，甜味能把心里的闷气压下去一点。' },
          ] },
        { id: 'gifts', x: 52, y: 28, label: '礼盒货架',
          lines: [
            { who: '', text: '货架最显眼的位置摆着一排进口松露巧克力礼盒，标价 ¥88，丝带系得很漂亮。' },
            { who: '', text: '看起来确实很体面——只是你不太确定，她到底喜不喜欢这么甜的东西。' },
          ] },
        { id: 'umbrellas', x: 78, y: 38, label: '门口伞架', clue: 'rainForecast',
          lines: [
            { who: '', text: '玻璃门边的伞架旁立着一块小黑板，粉笔字写着：“气象提醒：今夜有小雨，透明长柄伞 ¥25。”' },
            { who: '', text: '抬头看看玻璃门外，天色确实沉了下来，空气里带着潮意。' },
          ] },
      ],
      shop: [
        { item: 'milk',      needSpot: 'cooler',    text: '买下最后一瓶草莓牛奶（¥6）',       reply: '你付了六块钱，把冰凉的草莓牛奶揣进外套口袋里焐着。' },
        { item: 'umbrella',  needSpot: 'umbrellas', text: '买一把透明长柄伞（¥25）',          reply: '收银员帮你拆了包装袋。雨还没落下来，但带着总安心一点。' },
        { item: 'chocolate', needSpot: 'gifts',     text: '买下进口松露巧克力礼盒（¥88）',     reply: '你提着包装精致的礼盒走出收银台，心里稍微有了点底——大概吧。' },
      ],
    },
    corridor: {
      name: '艺术楼画室走廊', photo: 5, hasHeroine: false, away: true,
      firstLine: '艺术楼二楼的画室走廊亮着暖灯，班长陈远正蹲在角落里收拾展架和画框。',
      returnLine: '走廊很安静，窗外刚好能看见展厅门口。',
      hotspots: [
        { id: 'schedule', x: 24, y: 32, label: '展务排班表',
          lines: [
            { who: '', text: '公告栏上的展务表写着：“开放时间 19:30–21:00，21:00 清场，21:10 保安统一锁门。”' },
            { who: '', text: '算算时间，离彻底锁门还有一点余地。' },
          ] },
        { id: 'monitor', x: 52, y: 28, label: '班长陈远', clue: 'graceTime', flag: 'gotSpecialHelp',
          lines: [
            { who: '陈远', text: '哟，你可算来了？知夏七点多就在门口张望，我帮她拿水她都没离开签到台。' },
            { who: '陈远', text: '刚才指导老师路过，猛夸她那幅《下雨天的便利店》画得特别有温度，还顺口问了一句“画里那个人今天来了吗”。' },
            { who: '陈远', text: '她当时笑着说你堵在路上了，但眼神一下子就暗下去。对了，保安大叔那边我打过招呼了，真要看画的话，还能宽限十分钟。' },
          ] },
        { id: 'bench', x: 78, y: 38, label: '窗边长椅',
          lines: [
            { who: '', text: '窗边长椅上遗落着一支用了一半的 2B 铅笔，窗外刚好能看见展厅门口那盏暖黄色的路灯。' },
            { who: '', text: '远远望过去，她还一个人站在那盏灯底下。' },
          ] },
      ],
    },
  },
  phone: {
    zhixia: [
      { t: '18:52' },
      { from: 'her', text: '我先去展厅布置啦，你下课直接过来就好～' },
      { from: 'me',  text: '好！肯定准时到' },
      { t: '19:21' },
      { from: 'her', text: '你到哪啦' },
      { t: '19:34' },
      { from: 'her', text: '开始了哦，老师刚夸我这幅画呢' },
      { from: 'me',  text: '马上马上，在赶了' },
      { t: '19:58' },
      { sys: '“林知夏”撤回了一条消息' },
      { t: '20:05' },
      { from: 'me',  text: '路上有点堵，快到了' },
      { t: '20:15' },
      { from: 'her', text: '算了' },
    ],
    susuClue: 'susu',
    susuBase: [
      { t: '20:31' },
      { from: 'her', text: '你到了没？？' },
      { from: 'her', text: '她今天紧张了一整天，连晚饭都没吃两口' },
      { from: 'her', text: '作品就摆在进门第一个，她一直站在门口没往里走' },
    ],
    susuExtra: [
      { t: '20:43' },
      { from: 'her', text: '对了！！我刚想起来' },
      { from: 'her', text: '她八点前一直低头刷朋友圈，刷着刷着脸一下子就垮了，你是不是干啥了？？' },
    ],
    moments: [
      {
        clue: 'moment', isHer: true, name: '林知夏', text: '',
        photo: 'assets/l1.webp', photoPos: '50% 50%',
        time: '19:50 · 艺术楼展厅',
        btnText: '记下这条细节', notedText: '已记进小本本',
      },
      {
        clue: 'zhouMoment', avatarText: '周', name: '老周（大三学长）',
        text: '赶完海报拉着学弟在东门撸两串，江湖救急全靠兄弟！',
        photo: 'assets/l2.webp', photoPos: '85% 55%',
        comments: '<b>林知夏</b> 19:57 曾赞过（已取消）<br><b>小凯：</b>这不咱系最靠谱的摄影师嘛哈哈',
        time: '19:42 · 东门夜市',
        btnText: '记下这条朋友圈', notedText: '已记进小本本',
      },
    ],
  },
  script: {
    /* 第一幕 · 开场（5 选 1） */
    act1Open: [
      { id: 'a1_excuse', text: '“不好意思，路上太堵了，下课我就往这边赶了。”',
        effect: -1, honesty: -1, empathy: 0, thought: '又是堵车。你甚至没先问我冷不冷。',
        reply: [
          { who: '林知夏', text: '嗯。每次都堵。', expr: 'cold' },
          { who: '', text: '她把视线重新落回手机屏幕上，手指无意识地拨了一下耳边垂下来的头发。', expr: 'angry' },
        ] },
      { id: 'a1_steady', text: '放慢脚步站到她身旁，轻声说：“让你久等了。门口风大，手是不是凉了？”',
        effect: 1, honesty: 1, empathy: 1, thought: '……至少他没有一上来就急着找借口。',
        reply: [
          { who: '', text: '她顿了一下，没有往旁边躲，只是低头看了看自己捏紧的册子。', expr: 'hurt' },
          { who: '林知夏', text: '还好。就是站得有点久。', expr: 'cold' },
        ] },
      { id: 'a1_downplay', text: '“还好展还没撤完嘛，现在进去看也来得及？”',
        effect: -1, honesty: -1, empathy: -1, thought: '原来在他眼里，这只是一次可以随便迟到的普通作业。',
        reply: [
          { who: '林知夏', text: '对，没撤。九点才关门呢，你慢慢看。', expr: 'angry' },
          { who: '', text: '她的语气客气得像在跟一个不太熟的同学说话。' },
        ] },
      { id: 'a1_bribe', text: '“对不起对不起！今晚我请你吃顿好的赔罪！”',
        effect: 0, honesty: -1, empathy: 0, thought: '我要的从来不是一顿饭。',
        reply: [
          { who: '林知夏', text: '不用了，我不饿。', expr: 'cold' },
          { who: '', text: '她把宣传册又对折了一下，站得离你稍微远了半步。' },
        ] },
      { id: 'a1_awkward', text: '“你刚才发‘算了’的时候我吓坏了，一路跑过来的。”',
        effect: 0, honesty: 0, empathy: 0, thought: '你只害怕我生气，还是没想过我站在这里等了多久。',
        reply: [
          { who: '林知夏', text: '……跑这么急干嘛，反正也都这么晚了。', expr: 'cold' },
        ] },
    ],
    hubLookText: '先不急着往下说，环顾一下展厅门口的细节',
    hubNextText: '看着她手里的展览手册，试着把话接下去',
    earlyWarmOk: {
      you: '把草莓牛奶递给她', thought: '他还记得我喜欢这个……可是那件事还没说清楚。',
      reply: [
        { who: '', text: '她接过去握在手里，瓶身的凉意贴着指尖。' },
        { who: '林知夏', text: '……谢谢。不过我们先把刚才的事说完吧。', expr: 'cold' },
      ],
    },
    earlyWarmCold: {
      you: '在冷战时急着递出草莓牛奶', thought: '先把话说清楚，好吗。',
      reply: [
        { who: '林知夏', text: '我现在不想喝，你先拿回去吧。', expr: 'cold' },
        { who: '', text: '她没有接。看来气还没顺，光靠买东西没用。' },
      ],
    },
    earlyTrap: {
      you: '递出 ¥88 的进口巧克力礼盒', thought: '你觉得花钱买个贵礼盒，就能把我打发了吗？',
      reply: [
        { who: '', text: '她看了一眼精致的丝带礼盒，眉头反而轻轻蹙了起来。', expr: 'angry' },
        { who: '林知夏', text: '太甜了，我不吃这种。你不用专门花钱哄我的。', expr: 'angry' },
      ],
    },

    /* 第二幕 · 言外之意（新增潜台词试探，5 选 1） */
    act2Intro: [
      { who: '', text: '展厅里零星走出两个背着画袋的同学，笑着跟她打了声招呼。' },
      { who: '', text: '等旁人走远，她把微微散开的头发别回耳后，语气听起来像是在替你着想。', expr: 'cold' },
      { who: '林知夏', text: '我看你跑得满头汗，晚饭还没吃吧？要不你先去吃点东西，我自己收个尾就行。', expr: 'cold' },
    ],
    act2Choices: [
      { id: 'a2s_literal', text: '“那行，我确实还没吃，要不你在门口坐一会儿，我去买两个面包回来？”',
        effect: -1, honesty: 0, empathy: -1, thought: '我都说到这份上了，你还真打算转身就走。',
        reply: [
          { who: '林知夏', text: '嗯，你去吧。不用急着回来。', expr: 'angry' },
        ] },
      { id: 'a2s_push', text: '“我不饿！你别赶我走好不好，咱们先把展看完。”',
        effect: 0, honesty: 0, empathy: 0, thought: '好像我在无理取闹非要赶你走一样。',
        reply: [
          { who: '林知夏', text: '我哪有赶你走……只是怕你饿着。', expr: 'cold' },
        ] },
      { id: 'a2s_subtext', text: '“你现在不想让我走，对不对？我不饿，我也不去哪，我就站这儿陪你。”',
        effect: 1, honesty: 1, empathy: 2, thought: '……他听出来我在说反话了。',
        reply: [
          { who: '', text: '她垂在身侧的手指轻轻蜷了一下，眼神里那层硬壳松动了一丝。', expr: 'hurt' },
          { who: '林知夏', text: '……谁说不想让你走了。站着怪傻的。', expr: 'hurt' },
        ] },
      { id: 'a2s_change', text: '“我其实吃过一点了。对了，刚才那个走过去的是你们班同学吗？”',
        effect: -1, honesty: -1, empathy: -1, thought: '转移话题，还顺口漏了嘴说自己吃过一点……',
        reply: [
          { who: '林知夏', text: '哦，吃过一点了啊。挺好的。', expr: 'angry' },
        ] },
      { id: 'a2s_selfblame', text: '“我哪配吃饭呀，让你等这么久我该挨饿。”',
        effect: 0, honesty: -1, empathy: 0, thought: '别把自己说得这么可怜，搞得好像是我逼你一样。',
        reply: [
          { who: '林知夏', text: '你别阴阳怪气地拿自己出气，我又没罚你不准吃饭。', expr: 'cold' },
        ] },
    ],

    /* 第三幕 · 堵车的谎言（5 选 1 + 线索推演分真假，无“答案高亮”） */
    act3Intro: [
      { who: '', text: '沉默了一小会儿，她慢慢把手里折出印子的展览手册抚平。' },
      { who: '', text: '她忽然转过头，很平静地看着你。眼神里没有发火，却让你心里莫名一紧。', expr: 'cold' },
      { who: '林知夏', text: '东门那边，今天很堵吗？', expr: 'cold' },
    ],
    act3Choices: [
      { id: 'a3_lie', text: '“嗯……晚高峰，路口一直挪不动。”',
        effect: -2, honesty: -2, empathy: -1, thought: '19:42 老周的朋友圈我都看见了。你在我面前，连一句实话都不肯说。',
        reply: [
          { who: '', text: '她静静看着你两秒，嘴角扯出一个很淡、却让人发冷的弧度。', expr: 'angry' },
          { who: '林知夏', text: '是吗。那你一路赶过来，真是辛苦了。', expr: 'angry' },
          { who: '', text: '她低下头不再看你，整个人像隔了一层玻璃。' },
        ] },
      { id: 'a3_partial', text: '“其实……中间被学长拉住改海报，耽误了半小时。对不起，没提前跟你说。”',
        effect: 0, honesty: 1, empathy: 0, thought: '……只说了一半实话。那改完海报之后呢？',
        reply: [
          { who: '', text: '她睫毛轻轻颤了一下，语气没有刚才那么硬，但仍带着一点冷意。', expr: 'hurt' },
          { who: '林知夏', text: '嗯。我知道你不好意思拒绝别人。', expr: 'hurt' },
        ] },
      { id: 'a3_clue_trap', text: '“你是不是刷到老周朋友圈了？我真不是故意去撸串的，是他硬拉着我，我也没吃几口！”',
        wide: true, clueTag: true,
        needsAny: ['zhouMoment'], lockHint: '她为什么突然问起“东门”？也许该翻翻手机里的朋友圈',
        effect: -1, honesty: -1, empathy: 0, thought: '被抓包了才急着解释“是别人硬拉的”，重点是你骗了我啊。',
        reply: [
          { who: '林知夏', text: '哦，所以如果不是我刷到了，你还是打算继续说是堵车对吧。', expr: 'angry' },
          { who: '', text: '她移开视线，似乎比刚才更失望了。' },
        ] },
      { id: 'a3_confess', text: '“不是堵车。帮老周改完图，他拉我去东门坐了一会儿，我不好意思推辞，又怕你生气才骗你堵车。对不起，我把别人排在了你前面。”',
        wide: true, clueTag: true, breakthrough: true, admitLie: true,
        needsAny: ['zhouMoment'], lockHint: '她为什么突然问起“东门”？也许该翻翻手机里的朋友圈',
        effect: 1, honesty: 2, empathy: 1,
        thought: '……他自己说出来了。原来不是忘了，只是我太容易被往后排了。可他肯说实话，我心里那块冰松了一点。',
        reply: [
          { who: '', text: '她明显愣了一下，原本捏紧册子的手指慢慢松开。', expr: 'hurt' },
          { who: '林知夏', text: '……我刚才刷到老周的朋友圈了。', expr: 'hurt' },
          { who: '林知夏', text: '八点零五你跟我说堵车的时候，我盯着聊天框看了好久，本来想问你的，后来觉得没意思，就撤回了。', expr: 'hurt' },
        ] },
      { id: 'a3_dodge', text: '“我也没太看路，反正绕了一大圈才过来。”',
        effect: -1, honesty: -1, empathy: 0, thought: '还在绕。你宁愿糊弄过去，也不愿意跟我直说。',
        reply: [
          { who: '林知夏', text: '哦。好吧。', expr: 'cold' },
        ] },
    ],

    /* 第四幕 · 情绪反复与防线（新增，5 选 1） */
    act4Intro: [
      { who: '', text: '话虽然摊开了一点，但风里的寒意并没有立刻散去。' },
      { who: '', text: '她把视线从你脸上收回，轻轻吸了口气，声音带着一点克制不住的委屈和自我怀疑。', expr: 'hurt' },
      { who: '林知夏', text: '……我知道你不是故意的。可就算现在道了歉，刚才七点半到八点半那一个小时，也回不来了呀。我是不是太爱较真了？', expr: 'hurt' },
    ],
    act4Choices: [
      { id: 'a4_rush', text: '“过去的事就别再想了嘛，现在我都站在这儿了，咱们翻篇好不好？”',
        effect: -1, honesty: 0, empathy: -1, thought: '你只想快点结束这场不愉快，根本不想陪我把难过消化完。',
        reply: [
          { who: '林知夏', text: '嗯，翻篇吧。反正我也没力气再说了。', expr: 'cold' },
        ] },
      { id: 'a4_guilt', text: '“是我太差劲了，连这点小事都做不好，你干脆直接骂我一顿出气吧！”',
        effect: -1, honesty: -1, empathy: -1, thought: '你把话说得这么重，反倒让我觉得我是不是该反过来安慰你。',
        reply: [
          { who: '林知夏', text: '……我什么时候骂你了？别这样说话，怪累的。', expr: 'cold' },
        ] },
      { id: 'a4_validate', text: '“你一点都不较真。错过的时间确实补不回来，你现在就算还想再难过一会儿、不想马上原谅我，都是应该的。我不催你。”',
        effect: 1, honesty: 1, empathy: 2, thought: '……他没有急着要我马上笑出来。他允许我继续委屈一会儿。',
        reply: [
          { who: '', text: '她轻轻咬了一下嘴唇，眼底那层防备终于真正塌下来一角。', expr: 'hurt' },
          { who: '林知夏', text: '……你今天怎么突然这么会说话了。', expr: 'hurt' },
        ] },
      { id: 'a4_logic', text: '“以后我列个日程表，凡是跟你的约会都设双闹钟，保证绝不会再迟到。”',
        effect: 0, honesty: 0, empathy: 0, thought: '我想要的不是你像完成待办事项一样给我设闹钟。',
        reply: [
          { who: '林知夏', text: '……不用弄得跟打卡似的。', expr: 'cold' },
        ] },
      { id: 'a4_npc_empathy', text: '“而且我刚才听班长说，指导老师路过夸你画得有温度、问你男朋友怎么没来的时候，你还要笑着替我圆场——换成谁都会委屈的。”',
        wide: true, clueTag: true,
        needsAny: ['graceTime'], lockHint: '艺术楼走廊里或许有人看见了刚才展厅里的事',
        effect: 1, honesty: 1, empathy: 2, thought: '他连老师问我那句话都知道了……当时我笑得脸都僵了。',
        reply: [
          { who: '', text: '她眼睫轻轻一颤，低下头小声嘀咕了一句。', expr: 'hurt' },
          { who: '林知夏', text: '……陈远怎么什么都往外说啊。当时确实……挺尴尬的。', expr: 'hurt' },
        ] },
    ],

    /* 第五幕 · 说中心结（需 2 条以上线索才能解锁核心，同时提供单线索表面推演干扰） */
    act5Intro: [
      { who: '', text: '一阵晚风掠过路边的梧桐树，几片枯叶擦着石板滑过去。' },
      { who: '', text: '她低下头看着自己的鞋尖，声音比刚才轻了很多，像在说给自己听。', expr: 'hurt' },
      { who: '林知夏', text: '……其实你忙的话，早点发条消息直说就好了。我又不是不懂事。', expr: 'hurt' },
    ],
    act5Choices: [
      { id: 'a5_sensible', text: '“我知道你最懂事了，下次我一定提前发消息！”',
        effect: -1, honesty: -1, empathy: -1, thought: '我最讨厌听到的，就是“你真懂事”。',
        reply: [
          { who: '', text: '她的肩膀轻轻绷直了一瞬，声音冷了下去。', expr: 'cold' },
          { who: '林知夏', text: '嗯，我很懂事。所以以后有事你先忙自己的就好，不用急着赶过来。', expr: 'angry' },
        ] },
      { id: 'a5_nexttime', text: '“别想太多了，以后展览机会多的是，下次我一定第一个来。”',
        effect: -1, honesty: 0, empathy: -1, thought: '第一次，哪有下次。',
        reply: [
          { who: '林知夏', text: '……嗯。反正也只是一个课程展。', expr: 'hurt' },
          { who: '', text: '她低下头，把手里已经起皱的宣传册塞进了帆布包。' },
        ] },
      { id: 'a5_surface_clue', text: '“我刚才看了海报，知道这是你第一次参展，错过了开头确实是我的问题。”',
        clueTag: true,
        needsAny: ['poster', 'guestbook', 'susu'], lockHint: '环顾四周或看看手机，了解更多展厅里的细节',
        effect: 0, honesty: 0, empathy: 1, thought: '你只看见了海报上的名字，还是没明白我站在这里等了什么。',
        reply: [
          { who: '林知夏', text: '嗯……没事了，反正也快撤展了。', expr: 'cold' },
        ] },
      { id: 'a5_core_hit', text: '“你不用这么懂事。这是你第一次有作品公开展出，你紧张得连晚饭都没吃，却一直站在门口替我留着签到本的第一页……换作是我，早就委屈坏了。”',
        wide: true, clueTag: true, breakthrough: true, hitCore: true,
        needsMin: 2, needsFrom: ['poster', 'guestbook', 'susu', 'moment'],
        lockHint: '需要结合至少 2 处现场与手机线索，才能真正读懂她藏在“懂事”背后的心结',
        effect: 1, honesty: 1, empathy: 2, thought: '他全都看到了。他知道我站在这里，等的是什么。',
        reply: [
          { who: '', text: '她忽然抬起头，眼圈在路灯下微微泛红，嘴唇抿了一下，却没能再说出“没事”。', expr: 'hurt' },
          { who: '林知夏', text: '……你知道啊。', expr: 'hurt' },
          { who: '林知夏', text: '七点半开门的时候，好多同学都是男朋友陪着来拍照的。我一直在门口站着，谁来签字我都笑着说“第一页先空着”……站到八点多，脚都站酸了。', expr: 'hurt' },
        ] },
      { id: 'a5_guess', text: '“你是不是觉得我没把你放在心上？”',
        effect: 0, honesty: 0, empathy: 0, thought: '你像在猜一道阅读理解的标准答案，还是不知道我站在门口等了什么。',
        reply: [
          { who: '林知夏', text: '……没有。你想多了，我没那么小气。', expr: 'cold' },
        ] },
    ],
    act5BonusClue: 'painting',
    act5BonusChoices: [
      { id: 'a5_bonus_tease', text: '“哈哈刚才透过玻璃我偷看到你的画了，把我背影画得还挺帅嘛！”',
        effect: -1, honesty: 0, empathy: -1, thought: '……我现在笑不出来。别拿我熬了两周的心意开玩笑。',
        reply: [
          { who: '林知夏', text: '……谁画你了，别自作多情。', expr: 'cold' },
        ] },
      { id: 'a5_bonus_yes', text: '“而且刚才透过玻璃门，我看见你的画了。《下雨天的便利店》……画的是我们第一次一起躲雨的那天，对吧？”',
        wide: true, clueTag: true, breakthrough: true, bonusHit: true,
        effect: 1, honesty: 1, empathy: 2, thought: '他一眼就认出来了。我画了整整两个星期的晚上，就是想看他认出来的样子。',
        reply: [
          { who: '', text: '她怔了半秒，眼里的雾气忽然化开，忍不住轻轻吸了吸鼻子，嘴角却藏不住地微微弯了一下。', expr: 'soft' },
          { who: '林知夏', text: '……谁让你隔着玻璃偷看的。', expr: 'soft' },
          { who: '林知夏', text: '我本来想亲自带你站到它面前，看你能不能一眼认出来的。', expr: 'soft' },
        ] },
      { id: 'a5_bonus_wait', text: '什么也不急着说，只是安静地站近半步，等她把委屈说完。',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '至少现在，他真的在听。',
        reply: [{ who: '', text: '她深吸了一口气，轻轻呼出一点白雾，神色缓和了许多。', expr: 'soft' }] },
    ],

    /* 第六幕 · 起雨了与双向收尾 */
    act6Intro: [
      { who: '', text: '20:57。细密的秋雨忽然落了下来，一滴两滴打在台阶的石板上。' },
      { who: '', text: '展厅里啪嗒一声关掉了一半的灯，只剩门口这盏路灯还暖暖地亮着。' },
    ],
    act6Special: {
      text: '“刚才我去走廊找了班长，保安大叔答应宽限十分钟。现在，带我进去看你的画吧？第一页，我来签。”',
      thought: '他连门禁时间都去帮我问了。',
      reply: [
        { who: '', text: '她眼睛轻轻一亮，把帆布包重新往肩上提了提。', expr: 'soft' },
        { who: '林知夏', text: '……那走快点，真关灯就看不清颜色了。', expr: 'happy' },
        { who: '', text: '展厅里只剩两盏射灯还亮着。你站在那幅《下雨天的便利店》前看了很久，又在签到本空着的第一页，认真写下你的名字和一句话。' },
      ],
    },
    act6Items: {
      milk: {
        text: '从外套口袋里拿出草莓牛奶：“便利店最后一瓶，怕太凉一直揣在口袋里。”',
        okYou: '把揣在口袋里温过的草莓牛奶递给她', okThought: '瓶子还是微凉的，可是他记得我每次难过想喝这个。',
        okReply: [
          { who: '', text: '她接过去，指尖碰到瓶身上还留着的一点体温，低头笑了一下。', expr: 'soft' },
          { who: '林知夏', text: '……笨死了，揣口袋里也还是凉的。', expr: 'happy' },
        ],
        coldYou: '在气氛僵硬时递出草莓牛奶', coldThought: '……我现在真的喝不下。',
        coldReply: [{ who: '林知夏', text: '放你那儿吧，我现在不太想喝甜的。', expr: 'cold' }],
      },
      umbrella: {
        text: '撑开透明长柄伞，往她那边倾斜大半：“起雨了，别把画册淋湿了。”',
        thought: '雨点落下来的时候，伞先偏向了我这边。',
        reply: [
          { who: '', text: '细雨打在透明伞面上发出轻柔的沙沙声。她看了看被你遮住的肩膀，往前靠了半步。', expr: 'soft' },
          { who: '林知夏', text: '你自己半边肩膀都在外面了，往这边来一点。', expr: 'soft' },
        ],
      },
      chocolate: {
        text: '把 ¥88 的进口松露巧克力礼盒递给她：“刚才顺路买的。”',
        thought: '又买这么贵的礼盒……你还是不太懂我想要什么。',
        reply: [{ who: '林知夏', text: '谢谢，但太甜了我平时不爱吃这种……下次不用破费买这些了。', expr: 'cold' }],
      },
    },
    act6NextWithActs: '趁雨还不算大，把心里最后的话告诉她',
    act6NextPlain: '看着落下来的细雨，准备说今晚最后的话',
    act6Final: [
      { id: 'a6_obey', text: '“以后我都听你的，你说什么就是什么，保证再也不惹你生气了。”',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '我不需要你什么都顺着我……我只是想你对我说实话。',
        reply: [{ who: '林知夏', text: '……我不用你事事都听我的。下次记得准时来，也记得跟我说实话就好。', expr: 'soft' }] },
      { id: 'a6_mutual', text: '“其实你每次只回‘算了’、‘没事’，我心里也特别慌，怕猜错才不敢说实话。以后你不开心，能不能直接骂我两句，别一个人憋着？我学着更细心，你也别总自己扛着。”',
        wide: true, breakthrough: true, mutual: true,
        effect: 1, honesty: 2, empathy: 1, thought: '原来他也会慌。好像每次我把门关上，也在把他推远。',
        reply: [
          { who: '', text: '她安静地看了你一会儿，夜风把细雨吹得斜斜的，她的目光却很清亮。', expr: 'soft' },
          { who: '林知夏', text: '……好。那拉钩，以后我不说“算了”，你也不许再拿“堵车”糊弄我。', expr: 'happy' },
        ] },
      { id: 'a6_walk', text: '“雨下大了，先别站在风口聊了，我送你回宿舍吧。”',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '回去的路上，我们好像谁也不知道该说什么。',
        reply: [{ who: '林知夏', text: '嗯，走吧。今天也累了。', expr: 'cold' }] },
      { id: 'a6_snap', text: '“我都已经道过这么多次歉了，你还想怎么样？”',
        wide: true, snap: true, effect: -2, honesty: -3, empathy: -2, thought: '……原来在你眼里，是我一直在无理取闹。',
        reply: [
          { who: '', text: '她的目光彻底安静下来，连一点委屈都收了回去。', expr: 'angry' },
          { who: '林知夏', text: '我没想怎么样。你不用送了，我自己回去。', expr: 'angry' },
        ] },
    ],
  },
  endings: {
    best: {
      type: '隐藏最佳结局', title: '《下雨天的便利店》', quote: '“以后我不说‘算了’，你也不许再拿‘堵车’糊弄我。”',
      moodTone: 'clear', scar: false,
      sum: '你没有急着辩解，也没有用昂贵的礼物敷衍，而是接住了她的每一次试探与委屈，坦诚认错、读懂了她第一次参展的紧张，也真诚说出了自己的慌张。透明雨伞下，她第一次主动挽住了你的胳膊。',
      archive: '关系档案 · 已解锁回忆「下雨天的便利店」，她开始学着直接表达情绪。',
    },
    good: {
      type: '结局 · 真正和好', title: '《第一页》', quote: '“下次，早点来。”',
      moodTone: 'clear', scar: false,
      sum: '你说中了她真正在意的事，也用真诚守住了信任。那本签到本一直空着的第一页，最后还是由你认真写上了名字。',
      archive: '关系档案 · 心结已解开，信任度提升。',
    },
    surface: {
      type: '结局 · 表面原谅', title: '《没事了，真的》', quote: '“没事了，走吧。”',
      moodTone: 'rain', scar: true,
      sum: '她没有再发脾气，甚至还笑着跟你说晚安。可回宿舍的路上，她一直看着路边被雨打湿的树影。有些没说破的委屈，会被悄悄放进抽屉里。',
      archive: '关系档案 · 心结残留「展览迟到」：表面缓和，深层疙瘩并未完全解开。',
    },
    cool: {
      type: '结局 · 关系降温', title: '《我想一个人静静》', quote: '“今天有点累了，我们明天再聊吧。”',
      moodTone: 'rain', scar: true,
      sum: '她没有大吵大闹，只是安静地合上宣传册，一个人撑着伞往宿舍走去。你知道这件事并没有过去，只是被按下了暂停键。',
      archive: '关系档案 · 进入冷静期，线索与她当时的想法已记录在回放中。',
    },
    bad: {
      type: '决裂结局', title: '《你根本不懂》', quote: '“你不用送了，我自己回去。”',
      moodTone: 'storm', scar: true,
      sum: '细雨打湿了展厅门口的石板。她把折皱的宣传册收进包里，转身走进了夜色。不是因为七十分钟，而是因为直到最后，你也没有真正听见她在说什么。',
      archive: '关系档案 · 裂痕加深：她开始不再向你吐露真实的期待。',
    },
  },
});

/* ============================================================================
   故事 2 · 消息停在 21:14（女生宿舍楼下 6 / 夜间图书馆 10 / 晚霞教室 9）
   ============================================================================ */
window.STORIES.push({
  id: 'B',
  order: 2,
  stageTag: '大二秋 · 校园',
  title: '消息停在 21:14',
  surface: '打了两个小时游戏没回消息，她最后只回了一句“你玩得开心就好”。',
  mins: '约 16 分钟',
  intro: '晚上 22:10。刚打完三局排位，你看到 21:14 她发来的一句“在吗”，赶紧回完消息冲到女生宿舍楼下。雨后的地面亮晶晶的，她还一个人站在灯下看手机。',
  startClock: 22 * 60 + 10,
  startMoney: 120,
  startActions: 6,
  battery: 34,
  mainScene: 'dorm',
  endingPhoto: 6,
  rainAtAct6: false,
  acts: {
    1: { full: '第一幕 · 21:14 的停顿', short: '第一幕', minClock: 22 * 60 + 10 },
    2: { full: '第二幕 · 客气的反话',   short: '第二幕', minClock: 22 * 60 + 14 },
    3: { full: '第三幕 · 五排战绩',     short: '第三幕', minClock: 22 * 60 + 18 },
    4: { full: '第四幕 · 无声的委屈',   short: '第四幕', minClock: 22 * 60 + 21 },
    5: { full: '第五幕 · 被退回的画',   short: '第五幕', minClock: 22 * 60 + 25 },
    6: { full: '第六幕 · 门禁之前',     short: '第六幕', minClock: 22 * 60 + 28 },
  },
  prefs: [
    '熬夜画图累了时，最喜欢喝一罐热乎乎的可可',
    '遇到挫折时不会大哭，习惯躲起来自己消化',
    '最怕在难过的时候，觉得自己打扰了别人',
  ],
  clues: {
    draft:        '亮着的手机屏：她草稿箱里留着半截没发出去的话：“我今天被老师当众退作业的时候，真的挺想抱一下你的。”',
    coldCocoa:    '售货机旁长椅：放着一罐早已凉透、拉环都没拉开的红豆饮，她在晚风里已经坐了很久。',
    rejectedWork: '帆布包里的草稿：几张卷边画纸被红笔写着“缺乏个人表达，退回重写”，边角被攥皱又小心压平。',
    susu:         '室友苏苏说：她回宿舍眼睛肿肿的又下楼了，九点二十刷完你们宿舍老高的朋友圈，把一大段字全删了。',
    momentB:      '21:30 她的朋友圈：昏黄台灯下摊开着一页空白画纸，什么字也没配。',
    gaoMoment:    '21:20 室友老高的朋友圈：晒出五排三连胜战绩并 @了你——你根本不是手机静音没看到，是顺手切掉通知继续开了下一局！',
    libNote:      '图书馆靠窗桌角：她坐过的位子上留着一张草稿纸，画满了反复涂掉又重画的构图线。',
    chalkDraw:    '教室黑板角落：她用白粉笔画了一部只剩一格电的小手机，旁边写着“没关系，我自己画完”。',
    teacherNote:  '课代表周宁说：老师散场后其实托人留了话，夸她色彩很有灵气，退回重画是觉得她能画出更像自己的东西。',
  },
  items: {
    cocoa:   { name: '温热可可',           price: 8,  kind: 'warm', desc: '自助热饮柜刚拿出来的，暖手又解乏' },
    warmer:  { name: '暖手贴一包',         price: 15, kind: 'care', desc: '撕开就能发热，晚上站楼下正好用' },
    speaker: { name: '网红复古蓝牙小音箱', price: 98, kind: 'trap', desc: '礼盒很精致，但此刻显得有些突兀' },
  },
  places: [
    { id: 'dorm',      name: '女生宿舍楼下', note: '林知夏在这里站着', cost: 1 },
    { id: 'library',   name: '夜间图书馆',   note: '步行 4 分钟 · 热饮机与她坐过的桌', cost: 1 },
    { id: 'classroom', name: '晚霞教室',     note: '步行 5 分钟 · 课代表还在整理作业', cost: 1 },
  ],
  scenes: {
    dorm: {
      name: '女生宿舍楼下', photo: 6, hasHeroine: true,
      opening: [
        { who: '', text: '晚上 22:10。刚下过一阵小雨，宿舍楼前的地砖映着一排暖黄色的窗灯。' },
        { who: '', text: '她穿着薄荷绿针织开衫，一个人站在自动售货机旁边的路灯下，低着头滑动已经黑掉的手机屏幕。' },
        { who: '林知夏', text: '没事呀，你玩得开心就好。这么晚跑过来干嘛。', expr: 'cold' },
      ],
      returnLine: '你回到女生宿舍楼下。离宿管锁门还有二十来分钟，她还安静地站在路灯下。',
      hotspots: [
        { id: 'draft', x: 24, y: 31, label: '亮着的手机屏', clue: 'draft',
          lines: [
            { who: '', text: '她手腕微垂，手机屏幕还没来得及熄灭，聊天输入框里留着一行未发送的浅灰色草稿。' },
            { who: '', text: '你隐约看见几个字：“我今天有点难受，被老师当众退……”后面被删得只剩光标在闪。' },
          ] },
        { id: 'rejectedWork', x: 52, y: 26, label: '帆布包里的草稿', clue: 'rejectedWork',
          lines: [
            { who: '', text: '她肩上的帆布包鼓鼓囊囊，露出几张被红笔圈改过的构图草图。' },
            { who: '', text: '纸页右上角写着一行扎眼的评语：“缺乏个人表达，退回重写”。纸角被揉皱过，又被她一点点抚平。' },
          ] },
        { id: 'coldCocoa', x: 78, y: 38, label: '售货机旁长椅', clue: 'coldCocoa',
          lines: [
            { who: '', text: '自动售货机旁边的木长椅上，孤零零放着一罐已经彻底凉透的罐装饮品，拉环甚至还没拉开。' },
            { who: '', text: '罐身凝了一层细水珠——她从九点多开始，就已经一个人坐在这里吹冷风了。' },
          ] },
      ],
    },
    library: {
      name: '夜间图书馆', photo: 10, hasHeroine: false, away: true,
      firstLine: '晚上十点多的图书馆只剩几盏黄铜台灯亮着。左侧是高大的木书架，拐角处有自助热饮机和校园文创柜。',
      returnLine: '你又回到安静的图书馆一楼。',
      hotspots: [
        { id: 'libDesk', x: 24, y: 32, label: '她坐过的书桌', clue: 'libNote',
          lines: [
            { who: '', text: '靠窗那张长桌上留着她平时用的淡蓝色便利贴，草稿纸上画了四五版构图，每一版都被用力划了斜线。' },
            { who: '', text: '翻开的那本画册一直停在第 42 页，大概一个多小时都没翻动过。' },
          ] },
        { id: 'vending', x: 52, y: 28, label: '自助热饮与便民柜',
          lines: [
            { who: '', text: '热饮机里暖灯亮着，最下排温着几罐热可可（¥8）；旁边便民格里还有撕开即热的暖手贴（¥15）。' },
            { who: '', text: '这么凉的晚上，捧在手心肯定舒服。' },
          ] },
        { id: 'giftCase', x: 78, y: 38, label: '文创礼品柜',
          lines: [
            { who: '', text: '玻璃柜里摆着一款网红复古蓝牙小音箱，标价 ¥98，包装盒烫金发亮。' },
            { who: '', text: '看起来挺像一份拿得出手的“赔礼”——只是不知道她现在想不想听歌。' },
          ] },
      ],
      shop: [
        { item: 'cocoa',   needSpot: 'vending',  text: '买一罐温热可可（¥8）',           reply: '罐身滚烫，你用袖口垫着揣进外套里。' },
        { item: 'warmer',  needSpot: 'vending',  text: '买一包暖手贴（¥15）',            reply: '你把两片暖手贴塞进口袋，待会儿正好给她捂手。' },
        { item: 'speaker', needSpot: 'giftCase', text: '买下复古蓝牙小音箱礼盒（¥98）',  reply: '你提着精致的纸袋走出来，心里还是有点没底。' },
      ],
    },
    classroom: {
      name: '晚霞教室', photo: 9, hasHeroine: false, away: true,
      firstLine: '专业课教室的灯还没全关。黑板右下角隐约画着什么，课代表周宁正在讲台边清点明天要交的作业。',
      returnLine: '教室里空荡荡的，桌椅排得整整齐齐。',
      hotspots: [
        { id: 'chalkDraw', x: 24, y: 32, label: '黑板角落的小画', clue: 'chalkDraw',
          lines: [
            { who: '', text: '黑板最右下角，用半截白粉笔画着一部小小手机，右上角的电池图标只剩最后一格电。' },
            { who: '', text: '旁边是一行几乎快被擦掉的小字：“没关系，我自己画完。”' },
          ] },
        { id: 'classRep', x: 52, y: 28, label: '课代表周宁', clue: 'teacherNote', flag: 'gotSpecialHelp',
          lines: [
            { who: '周宁', text: '咦，你来找知夏？她七点多就收拾书包去图书馆了，走的时候眼眶红红的。' },
            { who: '周宁', text: '今天评图老师说话有点急，当着全班说她那张画“太四平八稳，没有自己的东西”。其实散场后老师专门把我叫住，托我带句话给她。' },
            { who: '周宁', text: '老师原话是：“林知夏的色彩和情绪感其实全班最好，我把稿子退回去，是觉得她完全能画出真正打动人的作品。”你快替我转告她吧！' },
          ] },
        { id: 'eraserDust', x: 78, y: 38, label: '靠窗的课桌',
          lines: [
            { who: '', text: '她常坐的靠窗桌面上落着一小堆橡皮碎屑，傍晚时她一定在这里一个人涂了又改、改了又涂。' },
          ] },
      ],
    },
  },
  phone: {
    zhixia: [
      { t: '19:40' },
      { from: 'her', text: '专业课刚下，我再去图书馆待一会儿' },
      { from: 'me',  text: '好，别太累啦' },
      { t: '21:14' },
      { from: 'her', text: '在吗' },
      { t: '21:19' },
      { sys: '“林知夏”撤回了一条消息' },
      { t: '21:25' },
      { from: 'her', text: '没事啦，你先忙' },
      { t: '22:02' },
      { from: 'me',  text: '刚打完排位！怎么啦宝贝' },
      { t: '22:04' },
      { from: 'her', text: '没事，你玩得开心就好' },
    ],
    susuClue: 'susu',
    susuBase: [
      { t: '22:06' },
      { from: 'her', text: '你可算回消息了！！' },
      { from: 'her', text: '她九点半回宿舍放书包的时候眼睛肿肿的，问她怎么了也不说，拿了手机又下楼坐着去了' },
    ],
    susuExtra: [
      { t: '22:13' },
      { from: 'her', text: '对了！！九点二十那会儿她刷到你们宿舍老高的朋友圈，刷完把打好的一大段字全删掉了' },
      { from: 'her', text: '你快点看看朋友圈吧，别再装傻了！' },
    ],
    moments: [
      {
        clue: 'momentB', isHer: true, name: '林知夏', text: '',
        photo: 'assets/l10.webp', photoPos: '50% 60%',
        time: '21:30 · 图书馆二楼',
        btnText: '记下这条细节', notedText: '已记进小本本',
      },
      {
        clue: 'gaoMoment', avatarText: '高', name: '老高（室友）',
        text: '兄弟们今晚五排三连胜杀疯了！感谢 @某位上单哥们 绝境翻盘，再来一把！',
        photo: 'assets/l6.webp', photoPos: '15% 60%',
        comments: '<b>林知夏</b> 21:24 浏览过动态<br><b>阿哲：</b>你小子刚才不是说有消息吗，结果秒点了下一局哈哈',
        time: '21:20 · 男生宿舍 406',
        btnText: '记下这条朋友圈', notedText: '已记进小本本',
      },
    ],
  },
  script: {
    act1Open: [
      { id: 'b1_excuse', text: '“就打了一局排位嘛，实在没法中途挂机坑队友。”',
        effect: -1, honesty: -1, empathy: 0, thought: '原来一局游戏，比我难过的时候更不能暂停。',
        reply: [
          { who: '林知夏', text: '嗯，我知道，挂机会扣信誉分的。', expr: 'angry' },
          { who: '', text: '她说得特别通情达理，反而让你心里发慌。' },
        ] },
      { id: 'b1_bribe', text: '“我错了！我现在就把游戏卸载掉，以后再也不玩了！”',
        effect: 0, honesty: -1, empathy: 0, thought: '我从来没让你为了我放弃喜欢的东西。',
        reply: [{ who: '林知夏', text: '你别这样，我没让你删游戏。搞得好像我多无理取闹一样。', expr: 'cold' }] },
      { id: 'b1_steady', text: '停在她面前喘口气，轻声说：“21:14 你发‘在吗’的时候，我没及时回。这么凉，怎么一个人在楼下站着？”',
        effect: 1, honesty: 1, empathy: 1, thought: '……他记住那个时间点了。',
        reply: [
          { who: '', text: '她手指在开衫袖口上轻轻捏了一下，眼神没那么疏离了。', expr: 'hurt' },
          { who: '林知夏', text: '宿舍里太闷了，下来透透气。', expr: 'cold' },
        ] },
      { id: 'b1_downplay', text: '“别生气啦，不就两个小时没看手机嘛，我这不是跑过来了吗。”',
        effect: -1, honesty: -1, empathy: -1, thought: '你以为我只是在计较回消息的速度。',
        reply: [
          { who: '林知夏', text: '我没生气呀，只是本来也没什么大事。', expr: 'cold' },
          { who: '', text: '她把手机按黑放进口袋，脚步往宿舍门方向挪了半步。' },
        ] },
      { id: 'b1_casual', text: '“正好刚下过雨空气挺好的，要不咱去小卖部逛一圈？”',
        effect: 0, honesty: 0, empathy: -1, thought: '你真觉得我现在有心情去逛小卖部吗。',
        reply: [{ who: '林知夏', text: '快锁门了，不去了。', expr: 'cold' }] },
    ],
    hubLookText: '先不急着保证什么，环顾一下楼下她身边的细节',
    hubNextText: '看着她微红的眼角，认真把话接下去',
    earlyWarmOk: {
      you: '把温热可可递给她', thought: '他还记得我喜欢喝热的……可我更想知道他刚才到底有没有在意我。',
      reply: [
        { who: '', text: '她双手捧住滚烫的罐子，暖意顺着掌心传开。' },
        { who: '林知夏', text: '……谢谢。不过你刚才手机，真的只是没听见吗？', expr: 'cold' },
      ],
    },
    earlyWarmCold: {
      you: '在气氛僵硬时递出温热可可', thought: '先别拿喝的糊弄我。',
      reply: [{ who: '林知夏', text: '太晚了，喝甜的睡不着，你先拿着吧。', expr: 'cold' }],
    },
    earlyTrap: {
      you: '递出 ¥98 的复古蓝牙小音箱礼盒', thought: '我只是想找个人说说话，不是想要一个音箱。',
      reply: [
        { who: '', text: '她看着包装精致的礼盒，反而轻轻叹了口气。', expr: 'angry' },
        { who: '林知夏', text: '你干嘛突然买这么贵的东西……不用这样的。', expr: 'angry' },
      ],
    },

    /* 第二幕 · 潜台词试探（5 选 1） */
    act2Intro: [
      { who: '', text: '楼道里飘出几个女生回寝室的笑声，门禁铃还有不到二十分钟。' },
      { who: '', text: '她把耳边被风吹乱的碎发理到耳后，声音平静得近乎客气。', expr: 'cold' },
      { who: '林知夏', text: '我这周画室作业挺多的，每天都熬到很晚。最近我就不老找你聊天啦，省得打扰你休息。', expr: 'cold' },
    ],
    act2Choices: [
      { id: 'b2s_literal', text: '“好呀，那你这周先专心把作业赶完，忙完咱们周末再好好出去玩！”',
        effect: -1, honesty: 0, empathy: -1, thought: '……果然，我不找你，你反而轻松多了。',
        reply: [{ who: '林知夏', text: '嗯，就这么说定了。', expr: 'angry' }] },
      { id: 'b2s_subtext', text: '“你不是怕打扰我，你是觉得今晚打扰到我了才往后退的吧？我不许你不找我。”',
        effect: 1, honesty: 1, empathy: 2, thought: '……他听懂我这句客气话背后的退缩了。',
        reply: [
          { who: '', text: '她微微一怔，目光落回你脸上，神色软了一角。', expr: 'hurt' },
          { who: '林知夏', text: '……我本来就挺扫兴的。', expr: 'hurt' },
        ] },
      { id: 'b2s_argue', text: '“你干嘛非得说这种赌气的话？我什么时候嫌你打扰过？”',
        effect: -1, honesty: 0, empathy: -1, thought: '我没有赌气，我是真的觉得自己多余。',
        reply: [{ who: '林知夏', text: '没赌气呀，我说认真的。', expr: 'angry' }] },
      { id: 'b2s_cheer', text: '“别熬太晚啦，作业随便画画能交差就行，身体要紧。”',
        effect: -1, honesty: 0, empathy: -1, thought: '“随便画画交差就行”……你根本不知道我有多在乎这份作业。',
        reply: [{ who: '林知夏', text: '……对我来说没法随便交差。', expr: 'cold' }] },
      { id: 'b2s_promise', text: '“不管你多晚发消息我都会陪你熬夜的！”',
        effect: 0, honesty: 0, empathy: 0, thought: '刚才九点多你也没陪啊，说这些有什么用。',
        reply: [{ who: '林知夏', text: '不用了，早点睡吧。', expr: 'cold' }] },
    ],

    /* 第三幕 · 五排战绩（5 选 1，双线索推演分真假） */
    act3Intro: [
      { who: '', text: '路灯下飘过几只小飞虫，远处球场的灯啪地一下全暗了。' },
      { who: '', text: '她抬起眼睛看了你一眼，语气平静得听不出波澜。', expr: 'cold' },
      { who: '林知夏', text: '你刚才……是真的把手机静音了，一点都没看到吗？', expr: 'cold' },
    ],
    act3Choices: [
      { id: 'b3_lie', text: '“真静音了！手机扣在桌子上，打完才翻过来看到的。”',
        effect: -2, honesty: -2, empathy: -1, thought: '老高朋友圈底下阿哲都说了你秒点下一局。你连这个都要骗我。',
        reply: [
          { who: '', text: '她唇角极轻地向下抿了一下，目光慢慢挪开。', expr: 'angry' },
          { who: '林知夏', text: '嗯，那就好。那确实不是你的错。', expr: 'angry' },
        ] },
      { id: 'b3_clue_trap', text: '“老高发朋友圈瞎吹的啦！我虽然扫到了，但你后面不是紧接着撤回了说‘没事’吗，我以为真没事才又开了一把。”',
        wide: true, clueTag: true,
        needsAny: ['gaoMoment'], lockHint: '她为什么问你“是不是真静音了”？去翻翻手机里的朋友圈',
        effect: -1, honesty: -1, empathy: -1, thought: '你把责任全推给我那句撤回的“没事”……好寒心。',
        reply: [
          { who: '林知夏', text: '嗯，是我自己发了“没事”，怪我自己咯。', expr: 'angry' },
        ] },
      { id: 'b3_partial', text: '“其实中间扫到过一眼提示，想着打完那把再回，结果一上头就忘了时间。对不起。”',
        effect: 0, honesty: 1, empathy: 0, thought: '……至少没有编借口骗我，可心里还是空落落的。',
        reply: [
          { who: '', text: '她垂下眼睫，轻轻呼了一口气。', expr: 'hurt' },
          { who: '林知夏', text: '嗯。我也猜到你正在兴头上。', expr: 'hurt' },
        ] },
      { id: 'b3_confess', text: '“我看到老高发的朋友圈了。21:14 你发消息的时候我瞄到了，想着打完这把就回，结果顺手又开了下一局。对不起，不是没看见，是我把游戏排在了你前面。”',
        wide: true, clueTag: true, breakthrough: true, admitLie: true,
        needsAny: ['gaoMoment'], lockHint: '她为什么问你“是不是真静音了”？去翻翻手机里的朋友圈',
        effect: 1, honesty: 2, empathy: 1, thought: '他没有敷衍我，也没有怪我自己发了“没事”，他自己把最难堪的实话说出来了。',
        reply: [
          { who: '', text: '她怔了一下，原本紧绷着的肩线悄悄松了下来。', expr: 'hurt' },
          { who: '林知夏', text: '……九点二十我刷到老高发三连胜的时候，本来打好了一长段话想发给你的。', expr: 'hurt' },
          { who: '林知夏', text: '看你玩得那么开心，我突然觉得自己发过去特别扫兴，就全删了。', expr: 'hurt' },
        ] },
      { id: 'b3_dodge', text: '“哎呀开黑太吵了，可能弹了一下我也没顾上看清是谁。”',
        effect: -1, honesty: -1, empathy: 0, thought: '没顾上看清是谁……原来如此。',
        reply: [{ who: '林知夏', text: '哦，正常。开黑的时候注意力都在屏幕上嘛。', expr: 'cold' }] },
    ],

    /* 第四幕 · 情绪反复（5 选 1） */
    act4Intro: [
      { who: '', text: '夜风顺着宿舍楼道吹出来，带起一阵潮湿的草木气息。' },
      { who: '', text: '她把手缩进薄荷绿开衫的袖口里，声音有点闷闷的。', expr: 'hurt' },
      { who: '林知夏', text: '……有时候我挺讨厌自己的。明明知道男生爱打游戏很正常，为什么我还是会因为两个小时没回消息就难过成这样啊。', expr: 'hurt' },
    ],
    act4Choices: [
      { id: 'b4_rush', text: '“别胡思乱想啦，笑一个呗，明天睡醒就全忘了！”',
        effect: -1, honesty: 0, empathy: -1, thought: '我还没哭完呢，你就催我笑一个。',
        reply: [{ who: '林知夏', text: '……笑不出来。', expr: 'cold' }] },
      { id: 'b4_validate', text: '“你不用讨厌自己。你不是因为我打游戏生气，是在最需要有人接住的时候落空了，换作任何人都会难过的。想生气就先气着，我在这儿听着。”',
        effect: 1, honesty: 1, empathy: 2, thought: '……原来我的难过不是矫情，他真的接住了。',
        reply: [
          { who: '', text: '她吸了吸鼻子，眼睛里的雾气散开了一点，轻轻“嗯”了一声。', expr: 'hurt' },
        ] },
      { id: 'b4_guilt', text: '“都怪我太幼稚只顾着打游戏，我根本配不上你，你骂我吧。”',
        effect: -1, honesty: -1, empathy: -1, thought: '又把话题引到自贬上……我哪有力气反过来哄你呀。',
        reply: [{ who: '林知夏', text: '……别动不动说配不配得上的，挺没意思的。', expr: 'cold' }] },
      { id: 'b4_logic', text: '“其实以后我们定个规矩，游戏局之间固定看一次手机就行。”',
        effect: 0, honesty: 0, empathy: 0, thought: '规矩定得再好，没有心疼也还是冷冰冰的。',
        reply: [{ who: '林知夏', text: '嗯，到时候再说吧。', expr: 'cold' }] },
      { id: 'b4_npc_empathy', text: '“而且我刚去过教室，知道今天评图老师说话有多急——本来就受了一肚子委屈，找我又扑了个空，你不难过才怪呢。”',
        wide: true, clueTag: true,
        needsAny: ['teacherNote'], lockHint: '去教室问问今晚专业课上到底发生了什么',
        effect: 1, honesty: 1, empathy: 2, thought: '他还特意跑去教室问了今天评图的事……',
        reply: [
          { who: '', text: '她微微睁大眼睛，声音软了下来。', expr: 'hurt' },
          { who: '林知夏', text: '……你去教室了？我还以为没人会懂那种当众被否定的感觉。', expr: 'hurt' },
        ] },
    ],

    /* 第五幕 · 说中心结（需至少 2 条线索解锁核心） */
    act5Intro: [
      { who: '', text: '宿舍楼里传来宿管阿姨提醒快锁门的广播声。' },
      { who: '', text: '她把帆布包带往肩上勒紧了一点，声音低低地落下来。', expr: 'hurt' },
      { who: '林知夏', text: '……其实我不需要你一直守着手机的。我自己待一会儿也就好了。', expr: 'hurt' },
    ],
    act5Choices: [
      { id: 'b5_sensible', text: '“对呀，两个人本来就要有各自的空间，你能想通太好了。”',
        effect: -1, honesty: -1, empathy: -1, thought: '我现在最不需要听的，就是大道理。',
        reply: [{ who: '林知夏', text: '嗯，我想通了。那我先上去了，晚安。', expr: 'angry' }] },
      { id: 'b5_surface_clue', text: '“我看你包里露出画纸了，是不是这周作业压力太大，我明天帮你查资料？”',
        clueTag: true,
        needsAny: ['rejectedWork', 'draft', 'susu'], lockHint: '环顾一下楼下她身边的细节，或者看看苏苏的消息',
        effect: 0, honesty: 0, empathy: 1, thought: '你只想着帮我解决作业，还是没听懂我今晚想要的是抱抱。',
        reply: [{ who: '林知夏', text: '不用啦，我自己能改。', expr: 'cold' }] },
      { id: 'b5_nexttime', text: '“那以后我发誓一定秒回你，一分钟都不耽误！”',
        effect: -1, honesty: 0, empathy: 0, thought: '不用保证做不到的事，你还是没问我今晚到底怎么了。',
        reply: [{ who: '林知夏', text: '……不用保证做不到的事。我没怪你。', expr: 'cold' }] },
      { id: 'b5_core_hit', text: '“你不是怕打扰我，你是熬了三个晚上的作业被老师当众退回来了吧？从教室坐到图书馆，在楼下吹凉了一罐热饮——21:14 你发‘在吗’，是真的很想找个人抱一下、骂两句吧。”',
        wide: true, clueTag: true, breakthrough: true, hitCore: true,
        needsMin: 2, needsFrom: ['rejectedWork', 'draft', 'coldCocoa', 'susu', 'libNote'],
        lockHint: '需要结合至少 2 处现场与手机线索，才能真正读懂 21:14 那句“在吗”',
        effect: 1, honesty: 1, empathy: 2, thought: '他全都看见了。他真的懂我 21:14 那句“在吗”背后的无助。',
        reply: [
          { who: '', text: '她眼圈一下红透了，憋了一整个晚上的委屈终于松了口子，声音带着一点轻颤。', expr: 'hurt' },
          { who: '林知夏', text: '……老师当着全班说，我熬了三个晚上改出来的画“没有自己的东西”。', expr: 'hurt' },
          { who: '林知夏', text: '我坐在图书馆翻了两个小时书，一页都没看进去。我就想给你打个语音，结果怕打断你开黑，打完字又全删了……', expr: 'hurt' },
        ] },
      { id: 'b5_guess', text: '“你今晚是不是遇到什么不开心的事了？”',
        effect: 0, honesty: 0, empathy: 0, thought: '问是问了，可好像只是顺口一问。',
        reply: [{ who: '林知夏', text: '没什么大事，画作业画得有点烦而已。', expr: 'cold' }] },
    ],
    act5BonusClue: 'chalkDraw',
    act5BonusChoices: [
      { id: 'b5_bonus_tease', text: '“哈哈你在黑板画的那个一格电小手机还挺萌的，下次我给你画个充电宝！”',
        effect: -1, honesty: 0, empathy: -1, thought: '……那时候我真的快撑不住了，一点都不觉得萌。',
        reply: [{ who: '林知夏', text: '……别笑了，随便涂的。', expr: 'cold' }] },
      { id: 'b5_bonus_yes', text: '“我还去教室了，看见黑板角落你画的那部只剩一格电的小手机……以后别一个人硬撑到没电才找我，好不好？”',
        wide: true, clueTag: true, breakthrough: true, bonusHit: true,
        effect: 1, honesty: 1, empathy: 2, thought: '连黑板角落那么小的一幅画，他都看见了，而且懂了我当时的无力。',
        reply: [
          { who: '', text: '她吸了吸鼻子，忍不住被你逗出一点带泪的笑意。', expr: 'soft' },
          { who: '林知夏', text: '……你怎么连黑板角都看啊，我以为值日生早就擦掉了。', expr: 'soft' },
        ] },
      { id: 'b5_bonus_wait', text: '轻轻拍拍她的肩膀，什么大道理都不讲，安静听她把委屈说完。',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '……现在终于有人听我说话了。',
        reply: [{ who: '', text: '她轻轻靠过来一点，肩膀不再那么紧绷了。', expr: 'soft' }] },
    ],

    act6Intro: [
      { who: '', text: '22:28。宿管阿姨已经走出来准备拉大门的铁锁，晚风吹得梧桐叶沙沙作响。' },
      { who: '', text: '离她上楼只剩最后几分钟。' },
    ],
    act6Special: {
      text: '“刚才我去教室碰见周宁了，她说老师散场后专门留了话——夸你色彩和情绪感全班最好，退稿是觉得你能画出真正打动人的作品，不是否定你。”',
      thought: '原来老师不是觉得我画得差……而且他特意跑去教室替我问了。',
      reply: [
        { who: '', text: '她微微睁大眼睛，压了一整晚的自我怀疑终于散开了一大片。', expr: 'soft' },
        { who: '林知夏', text: '……真的吗？老师真这么说的？', expr: 'happy' },
        { who: '', text: '她长长松了一口气，把包里卷边的草稿纸轻轻拍了拍：“那我明天再重新画一版。”' },
      ],
    },
    act6Items: {
      cocoa: {
        text: '从外套里拿出温热可可递给她：“图书馆热饮机刚拿的，捧着暖暖手。”',
        okYou: '把温热可可递给她', okThought: '还记得我熬夜难过时最喜欢喝热的。',
        okReply: [
          { who: '', text: '她接过去贴在脸颊边暖了一下，眉眼弯了起来。', expr: 'happy' },
          { who: '林知夏', text: '刚好还是热的。', expr: 'happy' },
        ],
        coldYou: '在气氛僵硬时递出热可可', coldThought: '……谢谢，可我现在喝不下去。',
        coldReply: [{ who: '林知夏', text: '你留着喝吧，我马上上楼了。', expr: 'cold' }],
      },
      warmer: {
        text: '拆开暖手贴塞进她冰凉的手心：“站在楼下吹这么久风，手都凉透了。”',
        thought: '他连我手凉都注意到了。',
        reply: [
          { who: '', text: '她握紧慢慢发烫的暖手贴，指尖回暖，嘴角也软了下来。', expr: 'soft' },
          { who: '林知夏', text: '……嗯，暖和多了。', expr: 'soft' },
        ],
      },
      speaker: {
        text: '把 ¥98 的复古蓝牙小音箱礼盒递给她：“刚才顺路买的，别难过了。”',
        thought: '又用贵东西哄我……他还是不太明白我难过的是什么。',
        reply: [{ who: '林知夏', text: '太贵了，你拿回去退了吧，我真的不需要这个。', expr: 'cold' }],
      },
    },
    act6NextWithActs: '锁门前最后两分钟，把心里的话认真告诉她',
    act6NextPlain: '看着快关上的宿舍大门，准备说今晚最后的话',
    act6Final: [
      { id: 'b6_obey', text: '“以后晚上我都不打游戏了，手机二十四小时专门守着你。”',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '我不想绑住你，只是希望你记得提前说一声。',
        reply: [{ who: '林知夏', text: '别这么说啦，该玩还是可以玩，记得提前告诉我一声就好。', expr: 'soft' }] },
      { id: 'b6_mutual', text: '“以后我开黑前先跟你报备，真有事你直接弹语音打断我，别怕扫我的兴。你难过的时候，能第一时间想到我，比赢十把游戏都重要。”',
        wide: true, breakthrough: true, mutual: true,
        effect: 1, honesty: 2, empathy: 1, thought: '原来我也可以直接打扰他，不用把难过藏起来。',
        reply: [
          { who: '', text: '她看着你，眼里的雾气彻底散了，轻轻点了一下头。', expr: 'soft' },
          { who: '林知夏', text: '好。那下次我不只发“在吗”了，我直接说我想你了。', expr: 'happy' },
        ] },
      { id: 'b6_walk', text: '“快锁门了，你先上去早点休息吧。”',
        wide: true, effect: 0, honesty: 0, empathy: 0, thought: '……今晚的话，终究还是没说出口。',
        reply: [{ who: '林知夏', text: '嗯，你也早点回宿舍。', expr: 'cold' }] },
      { id: 'b6_snap', text: '“不就一局游戏晚回了一会儿吗，你至于在这儿摆脸色吗？”',
        wide: true, snap: true, effect: -2, honesty: -3, empathy: -2, thought: '……算了，不该对你抱期待的。',
        reply: [
          { who: '', text: '她的目光彻底凉了下来，转身推开了宿舍楼的玻璃门。', expr: 'angry' },
          { who: '林知夏', text: '对，是我小题大做。晚安。', expr: 'angry' },
        ] },
    ],
  },
  endings: {
    best: {
      type: '隐藏最佳结局', title: '《一格电的夜晚》', quote: '“下次我不只发‘在吗’了，我直接说我想你了。”',
      moodTone: 'clear', scar: false,
      sum: '你没有拿借口敷衍，也没用删游戏赌气，而是读懂了 21:14 那句欲言又止背后的无助。她在门禁前笑起来，把你给的热可可紧紧抱在怀里。',
      archive: '关系档案 · 已解锁回忆「一格电的夜晚」，她开始愿意向你展示脆弱。',
    },
    good: {
      type: '结局 · 真正和好', title: '《还不算晚》', quote: '“……现在问，也还不算太晚。”',
      moodTone: 'clear', scar: false,
      sum: '你终于听见了她藏了一整晚的委屈。门禁铃响起前，她朝你挥了挥手，脚步轻快地跑上了楼梯。',
      archive: '关系档案 · 心结已解开，沟通方式变得更坦诚。',
    },
    surface: {
      type: '结局 · 表面原谅', title: '《你玩得开心就好》', quote: '“没事啦，你快回宿舍吧。”',
      moodTone: 'rain', scar: true,
      sum: '她没有再追究你晚回消息的事，只是往后很长一段时间，难过时她又习惯了自己消化。',
      archive: '关系档案 · 心结残留「停在 21:14 的消息」。',
    },
    cool: {
      type: '结局 · 关系降温', title: '《各自上楼》', quote: '“今天有点累，明天再说吧。”',
      moodTone: 'rain', scar: true,
      sum: '宿管拉上了铁门。隔着玻璃，你看见她低着头走上二楼，手里还攥着那份被退回的画稿。',
      archive: '关系档案 · 进入冷静期，她重新关上了心门。',
    },
    bad: {
      type: '决裂结局', title: '《就一局游戏而已》', quote: '“对，是我小题大做。”',
      moodTone: 'storm', scar: true,
      sum: '你把她的沉默当成了无理取闹。玻璃门在身后缓缓合上，有些话以后再也不会发过来了。',
      archive: '关系档案 · 裂痕加深：她彻底收回了想依赖你的手。',
    },
  },
});
