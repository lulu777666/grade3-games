// ============================================================
//  小樱 · 同龄好友陪伴系统（状态感知台词 + 每天1次30秒悄悄话 + 成长手账）
//  所有数据存在 S.sakura 中，跨周不清零
// ============================================================
function sakuraState() {
  if (!S.sakura || typeof S.sakura !== 'object') S.sakura = {}
  const k = S.sakura
  if (!Array.isArray(k.diary)) k.diary = []
  if (!Array.isArray(k.moods)) k.moods = []
  if (!Number.isFinite(k.topicIdx)) k.topicIdx = 0
  if (k.lastChatDate === undefined) k.lastChatDate = ''
  return k
}

const SAKURA_MOODS = [
  {
    id: 'happy', icon: '😄', label: '超开心',
    replies: [
      '太好啦！看到你笑，我的樱花瓣都要开心得飘起来了～',
      '耶！开心的时候脑袋转得最快，今天肯定特别顺！',
      '哇，我也跟着你开心！把这份好心情存进我们的手账里～',
    ],
  },
  {
    id: 'ok', icon: '🙂', label: '平平淡淡',
    replies: [
      '平平淡淡也挺舒服的～咱们不慌不忙，像散步一样做几道题就好！',
      '嗯嗯，稳稳当当的一天！我就在你旁边陪着你～',
      '平平静静最容易看清题目里的陷阱啦，一起冲吧！',
    ],
  },
  {
    id: 'tired', icon: '😮‍💨', label: '有点累',
    replies: [
      '抱抱你～上学是不是消耗了好多能量？今天别勉强自己，选最轻松的一关玩两下就好！',
      '累了就先深呼吸三次～我不催你，能做多少算多少，我已经觉得你很棒了！',
      '辛苦啦薇薇！先喝口温水歇一歇，想停下来休息也没关系的～',
    ],
  },
  {
    id: 'annoyed', icon: '😤', label: '有点烦',
    replies: [
      '谁惹我的好朋友不高兴啦？抱抱！先把烦心事甩到一边，我借你一个小樱的护盾挡掉坏心情！',
      '心情烦的时候做数学确实容易看花眼，我们先挑简单一点的，实在不想做就去休息，好不好？',
      '收到！今天允许你慢慢来，有我陪着你，坏情绪一会儿就散掉啦！',
    ],
  },
]

const SAKURA_TOPICS = [
  { q: '今天在学校有没有什么好玩的小事呀？', opts: [
    { t: '😄 和同学开心聊天了', reply: '真棒！有好朋友一起笑，一整天都会发光呢！' },
    { t: '✨ 学到了新本领', reply: '哇，悄悄变厉害的感觉是不是超爽！' },
    { t: '🌿 就是普通的一天', reply: '安安静静的一天也很珍贵呀，明天一定会有小惊喜～' },
  ] },
  { q: '遇到特别难的题有点想放弃时，你最想用哪个小秘诀？', opts: [
    { t: '🌬️ 深呼吸，再读一遍题', reply: '这一招超管用！好多难题其实就藏在最后半句话里呢～' },
    { t: '✏️ 画个小图帮帮忙', reply: '对对对！把数字画出来，题目的小心思一下就露馅了！' },
    { t: '🤝 先问问小樱或看看提示', reply: '嘻嘻，随时叫我！好朋友就是用来互相帮忙的～' },
  ] },
  { q: '如果明天突然放假一天，你最想做什么？', opts: [
    { t: '😴 睡到自然醒', reply: '哈哈我也想！把电充得满满的，醒来元气满分！' },
    { t: '🎨 玩喜欢的游戏或画画', reply: '做自己喜欢的事最快乐啦，记得叫上我一起玩～' },
    { t: '🌳 和爸爸妈妈出去逛逛', reply: '和家人一起去吹吹风，感觉什么烦恼都会飞走！' },
  ] },
  { q: '最近做过的数学题里，你觉得自己哪一点进步最大？', opts: [
    { t: '👀 看题更仔细了', reply: '我也发现了！你现在很少掉进粗心的小坑里啦！' },
    { t: '🧠 难题也敢去碰了', reply: '真的！敢去动脑筋就已经超过一大半人啦～' },
    { t: '⚡ 算得比以前稳了', reply: '稳稳当当拿分，比单纯赶速度厉害多啦！' },
  ] },
  { q: '要是能拥有一种小魔法，你最想要哪一个？', opts: [
    { t: '🔍 一眼看穿题目陷阱', reply: '哈哈！其实你认真读两遍题的时候，就已经有这个魔法啦！' },
    { t: '⏰ 让写作业时间飞快溜走', reply: '专心的时候时间真的会变快！我们一起一关一关秒掉它～' },
    { t: '🦋 变成一只自由的小蝴蝶', reply: '那我变成樱花瓣，风一吹就陪你到处飞！' },
  ] },
  { q: '今天有没有想夸一夸自己的地方？', opts: [
    { t: '💪 我没有偷懒，坐下来了', reply: '光是打开它开始第一步，就已经超级了不起啦！' },
    { t: '🌈 刚才忍住没发脾气', reply: '哇，会照顾自己情绪的女孩最酷了！给你竖大拇指！' },
    { t: '🌸 我一直在慢慢变好', reply: '对呀，每天进步一点点，回头看就会吓一跳！' },
  ] },
  { q: '你更喜欢哪种颜色的周末下午？', opts: [
    { t: '☀️ 金灿灿的太阳天', reply: '晒着暖暖的太阳心情都会变亮，像金色小樱光环一样！' },
    { t: '🌧️ 窝在屋里听雨声', reply: '听着雨声看会儿书，感觉像躲进秘密基地一样安心～' },
    { t: '🌤️ 凉凉快快有微风', reply: '有风的时候最适合樱花飘啦，呼——' },
  ] },
  { q: '如果小樱今天给你带了一样小零食，你想要什么？', opts: [
    { t: '🍓 酸酸甜甜的草莓', reply: '递给你！吃一颗补充元气，脑袋瞬间清醒！' },
    { t: '🧁 软乎乎的小蛋糕', reply: '哇，甜蜜能量 +100！不过吃完记得漱口哦～' },
    { t: '🥛 暖暖的牛奶或豆浆', reply: '暖呼呼的最舒服啦，喝完浑身都很有力气！' },
  ] },
  { q: '错题本里的题目，你现在看它们像什么？', opts: [
    { t: '👾 等着被消灭的小怪兽', reply: '哈哈！而且每消灭一道，你就真的把它学会了，超解气！' },
    { t: '📝 提醒我小心的便签条', reply: '对！它们专门帮我们挡掉考试时可能会犯的错～' },
    { t: '🌱 还没长大成才的小种子', reply: '你一浇水思考，它们就变成你的本领啦！' },
  ] },
  { q: '和爸爸一起用“爸爸的钱包”目标，你觉得最开心的是什么？', opts: [
    { t: '👛 靠自己努力挣来的成就感', reply: '自己挣来的零花钱花起来特别有底气对不对！' },
    { t: '🎀 给小樱挑漂亮的裙子头饰', reply: '嘿嘿，我超喜欢你给我搭的每一套衣服！' },
    { t: '🏆 爸爸夸我厉害的时候', reply: '爸爸其实一直在偷偷为你骄傲呢，加油呀薇薇！' },
  ] },
  { q: '做对一道卡了半天的难题时，心里是什么感觉？', opts: [
    { t: '🎉 像放了一朵大烟花', reply: '我懂！那种“原来是这样！”的瞬间最让人上瘾啦！' },
    { t: '😌 长舒一口气超轻松', reply: '脑子动通的那一刻，整个人都轻飘飘的～' },
    { t: '😎 想立刻再试试下一道', reply: '哈哈，越难越敢冲，这就是小剑士的气势！' },
  ] },
  { q: '如果今天只能做一件让自己开心的事，你想选？', opts: [
    { t: '🎵 听一首喜欢的歌', reply: '跟着节奏摇一摇，烦恼马上就被震掉一半！' },
    { t: '🤗 找爸爸妈妈抱一下', reply: '充个电再出发！家人的拥抱永远是最强的魔法～' },
    { t: '📖 看一会儿喜欢的课外书', reply: '钻进喜欢的故事里，是最棒的休息方式啦！' },
  ] },
  { q: '在学校课间十分钟，你最喜欢怎么过？', opts: [
    { t: '🏃 去走廊或操场透透气', reply: '多出去跑两步晒晒太阳，回来上课才不犯困！' },
    { t: '💬 和好朋友说悄悄话', reply: '好朋友之间总有讲不完的趣事，真羡慕呀！' },
    { t: '✏️ 整理桌面准备下节课', reply: '哇，这么有条理，做题肯定也很细心！' },
  ] },
  { q: '面对每周 4 天的小目标，你现在觉得？', opts: [
    { t: '😊 比天天打卡轻松多啦', reply: '对呀！剩下的日子可以安心休息、看书和玩耍～' },
    { t: '🚀 我想挑 4 天一鼓作气拿下', reply: '有计划太棒啦！高效专注比磨洋工强一百倍！' },
    { t: '🌸 慢慢来，不急不躁', reply: '不着急，按自己的节奏一步步来最稳啦～' },
  ] },
  { q: '如果你是老师，你会给今天的自己打多少分？', opts: [
    { t: '💯 态度满分 100 分', reply: '只要认真动脑筋了，态度就值得一个大大的 100 分！' },
    { t: '🌟 进步加分 95 分', reply: '留 5 分给明天的惊喜，每天都有小盼头！' },
    { t: '💪 勇敢坚持 99 分', reply: '今天也很棒！我再送你 1 分友情的鼓励，凑够 100！' },
  ] },
  { q: '小樱每次换裙子，你挑搭配的时候会怎么选？', opts: [
    { t: '💖 按今天的心情选颜色', reply: '粉粉的温柔、蓝蓝的清爽、紫紫的梦幻，你挑的我都爱！' },
    { t: '👑 先想好要配哪顶头饰', reply: '哇，小小造型师上线啦！难怪每次都这么搭！' },
    { t: '✨ 集齐一套最有满足感', reply: '我也超期待把新裙子、新鞋子全都试穿一遍！' },
  ] },
  { q: '考试或者小测验前，你会有点小紧张吗？', opts: [
    { t: '💓 有一点点心跳加速', reply: '其实有一点点紧张说明你想做好！深呼吸两下就能稳住～' },
    { t: '😎 不紧张，就当平时闯关', reply: '心态超稳！把小测验当成平时打怪，反而更容易拿高分！' },
    { t: '🛡️ 有小樱在旁边就不怕', reply: '对！我一直都在呢，先做会做的，不会的先跳过回头再想！' },
  ] },
  { q: '做错题的时候，哪种安慰最能让你好起来？', opts: [
    { t: '🤗 “没关系，错一次就少一个坑”', reply: '真的！平时把坑踩完了，考试的时候就全是坦途啦！' },
    { t: '💡 “看懂哪一步卡住就赢了”', reply: '抓到卡住的那一步，下次再遇到直接绕开走，超聪明！' },
    { t: '☕ “先歇十秒再继续”', reply: '好嘞，不急着点下一题，先弄明白再走～' },
  ] },
  { q: '你觉得数学在生活里什么时候最有用？', opts: [
    { t: '🛒 去买东西算零钱的时候', reply: '算得清清楚楚，再也不会被多扣钱或算错账啦！' },
    { t: '⏰ 看钟表安排玩和学习时间', reply: '自己做时间的小主人，感觉超级独立！' },
    { t: '🧩 像破案一样推理密码的时候', reply: '对呀！动脑筋把线索拼出来，像小侦探一样酷！' },
  ] },
  { q: '晚上睡前如果能做个美梦，你希望梦到什么？', opts: [
    { t: '🌸 在樱花树下野餐', reply: '那我提前把野餐垫铺好，等你来找我玩！' },
    { t: '🏰 去神奇的城堡冒险', reply: '记得带上小宝剑和勇气，肯定好玩极了！' },
    { t: '🐶 和毛茸茸的小动物一起玩', reply: '软绵绵的最治愈啦，祝你今晚睡个好觉～' },
  ] },
  { q: '这周剩下的休息时间，你想怎么奖励努力的自己？', opts: [
    { t: '🎮 痛痛快快玩喜欢的游戏', reply: '该学的时候专注，该玩的时候就尽情开心！' },
    { t: '🍰 和家人一起吃点好吃的', reply: '美食最能犒劳认真动脑筋的小脑袋啦！' },
    { t: '🛌 好好睡个懒觉发发呆', reply: '给大脑放个假，也是很重要的充电哦～' },
  ] },
  { q: '你喜欢“动脑筋解出难题”还是“刷好多简单题”？', opts: [
    { t: '🧠 少一点但要动脑筋的', reply: '握手！几道好题琢磨透，比胡乱写几十道管用太多啦！' },
    { t: '🪜 先热身几道再挑战难的', reply: '我们的闯关就是第 1 关热身、第 3 关变难，超适合你！' },
    { t: '🎯 把以前错的真正弄懂', reply: '弄懂一道错题抵得上做十道会的题，思路太清晰了！' },
  ] },
  { q: '如果给未来的自己写一句话，你想写什么？', opts: [
    { t: '🌟 “谢谢现在的我没放弃”', reply: '未来的你看到这句话，一定会笑着给你点个赞！' },
    { t: '🦋 “要一直保持好奇和勇敢”', reply: '有好奇心又有勇气，不管学什么都会很精彩！' },
    { t: '💖 “记得每天都要开开心心的”', reply: '没错！成绩很重要，但你的开心和健康永远第一！' },
  ] },
  { q: '今天想让小樱在手账上记一句什么话送给你？', opts: [
    { t: '🔥 “今天的薇薇超级专注！”', reply: '写上去啦！专心致志的你真的很有魅力！' },
    { t: '🌈 “慢慢来，每一步都算数！”', reply: '记好啦！不跟别人比快，只跟昨天的自己比进步～' },
    { t: '👑 “向着爸爸的钱包冲呀！”', reply: '哈哈，目标锁定！咱们稳稳拿下！' },
  ] },
]

const SAKURA_DAILY_LINES = [
  '今天也不用刷好多题，把几道好题看仔细就超厉害！',
  '遇到拿不准的题别急着猜，先在草稿纸上画一画试试～',
  '其实我每天都在偷偷佩服你，那么难的题你也敢去想！',
  '咱们不求快，稳稳把每一道题想明白就是大胜利！',
  '做累了就伸个懒腰看看远处，保护眼睛也很重要哦～',
  '偷偷告诉你，每弄懂一道错题，我都会更厉害一点呢！',
]

function addDiary(icon, text, kind) {
  const k = sakuraState(), d = today()
  const dup = k.diary.find(x => x.day === d && x.text === text)
  if (dup) return
  k.diary.push({ date: shortDate(), day: d, time: timeStr(), icon: icon || '🌸', text, kind: kind || 'note' })
  if (k.diary.length > 60) k.diary.shift()
}

function sakuraNote(type, detail, diaryIcon, diaryText) {
  const k = sakuraState()
  k.lastEvt = { type, detail: detail || '', ts: Date.now() }
  if (diaryText) addDiary(diaryIcon || '🌸', diaryText, type)
}

function sakuraTodayMood() {
  const k = sakuraState(), d = today()
  const m = k.moods.find(x => x.day === d)
  return m ? SAKURA_MOODS.find(x => x.id === m.id) || null : null
}

function sakuraCanChat() {
  return sakuraState().lastChatDate !== today()
}

function sakuraPick(arr, skip) {
  if (!arr || !arr.length) return ''
  const pool = arr.length > 1 && skip ? arr.filter(x => x !== skip) : arr
  return pool[Math.floor(Math.random() * pool.length)]
}

function sakuraSay(forTap) {
  const k = sakuraState(), p = petNow(), now = Date.now(), h = new Date().getHours()
  let cands = null
  // 1. 优先回应 15 分钟内刚发生的学习/成就事件
  if (k.lastEvt && now - k.lastEvt.ts < 15 * 60 * 1000) {
    const e = k.lastEvt
    if (e.type === 'test_100') cands = ['刚才那个 100 分也太帅了吧！雷光一闪我都看呆了！', '薇薇你太厉害了！我要把今天这件大事写进手账里！']
    else if (e.type === 'test_90') cands = [`考了 ${e.detail} 分！离满分就差一点点，你真的越来越稳啦！`, `${e.detail} 分好棒！把那几道错题瞄一眼，下次肯定 100！`]
    else if (e.type === 'test_low') cands = [`${e.detail} 分没关系！每次测验都是帮我们提前发现小漏洞，看懂讲解就赚到啦！`, '别灰心呀！我已经把刚才那几道题记下来，咱们专挑薄弱的练两道就好～']
    else if (e.type === 'boss_win') cands = [`哇！${e.detail || '恶鬼'}被你一刀劈开的时候，我心跳还在咚咚响！`, `不愧是我的好搭档！${e.detail || '恶鬼'}也挡不住认真动脑的你！`]
    else if (e.type === 'boss_lose') cands = ['刚才差点就赢了！恶鬼好狡猾，咱们先看清那道题的套路，下次一定斩掉它！', '没事没事，连剑士都会被绊一下呢！喝口水再来或者先休息都行～']
    else if (e.type === 'level_fail') cands = ['差一点就全对拿⭐了！其实会做的那些你已经稳了，只差把最后那一个小坑补上～', '别难过！错题本会帮我们记住它，专项练 2 题就能彻底消灭掉！']
    else if (e.type === 'level_perfect') cands = ['刚才那一关一题不错！你思考的样子真的超级酷！', '全对拿⭐的感觉是不是超棒？咱们继续保持这个好手感！']
    else if (e.type === 'hard_ok') cands = ['刚才那道难题连我都差点被绕晕，你居然想出来了！太厉害了！', '动脑筋拿下难题的时候最帅了！金光闪闪的！']
    else if (e.type === 'wrong_clear') cands = ['哇！错题本竟然清空了！你现在把以前的坑全都填平啦！', '没有一只错题小怪兽能逃过你的手心，太有成就感了！']
    else if (e.type === 'dress') cands = [`换上「${e.detail || '新装扮'}」真好看！快看看我是不是更闪亮了～`, `谢谢薇薇！你的眼光比店长还棒，「${e.detail || '这件'}」超级适合我！`]
    else if (e.type === 'week4') cands = ['这周 4 天打卡全达成啦！剩下的几天可以轻松玩，不用有压力啦～', '每周 4 天的约定完成啦！你自律起来真的让人超佩服！']
    else if (e.type === 'wallet') cands = ['耶！！靠你自己动脑筋换到了爸爸的钱包，我也跟着沾光超开心！', '一整周的努力变成兑换券啦，快截图发给爸爸看！']
  }
  // 2. 关心今天的心情（如果是累或烦，温柔陪伴）
  const mood = sakuraTodayMood()
  if (!cands && mood && (mood.id === 'tired' || mood.id === 'annoyed') && !forTap) {
    cands = mood.replies
  }
  // 3. 时间感知
  if (!cands && !forTap) {
    if (h >= 21) cands = ['夜深啦，做完这一小关我们就准备睡觉觉吧，明天脑袋才会更灵光～']
    else if (h >= 6 && h < 9) cands = ['早安呀薇薇！新的一天，先挑个轻松的关卡醒醒脑吧！']
  }
  // 4. 周进度 / 间隔天数感知
  if (!cands && !forTap) {
    if (dailyWeekDone()) cands = ['这周 4 天打卡已经集满啦，今天想玩就轻松玩一两关，不想刷也可以休息哦～']
    else if (S.lastDay && S.lastDay !== today()) {
      const t0 = new Date(); t0.setHours(0, 0, 0, 0)
      const d0 = new Date(S.lastDay.replace(/-/g, '/')); d0.setHours(0, 0, 0, 0)
      const gap = Math.round((t0 - d0) / 86400000)
      if (gap >= 2) cands = ['好久不见呀！今天不用赶进度，咱们先挑一关找找手感～']
    }
  }
  if (!cands) {
    cands = SAKURA_DAILY_LINES.concat(p.say, mood ? mood.replies : [])
  }
  const line = sakuraPick(cands, k.lastLine)
  k.lastLine = line
  return line
}

function sakuraResultLine(kind, extra) {
  let msg = ''
  if (kind === 'boss_win') msg = `哇！${extra || '恶鬼'}被打败啦！刚才那几步推理真稳，我就知道你能行！`
  else if (kind === 'boss_lose') msg = '就差一丢丢！恶鬼这次占了点便宜，看清刚刚那道题的陷阱，下回一定把它劈开！'
  else if (kind === 'perfect') msg = '全部答对拿⭐啦！题不用多，把每一道都看透才是真本事！'
  else if (kind === 'fail') msg = '差一点点全对！错的题已经收进错题本了，只要练对 2 道类似题就能消灭它～'
  else if (kind === 'drill_ok') msg = '耶！2 题全对消灭错题！这种靠自己把难点攻克的感觉最棒了！'
  else if (kind === 'drill_fail') msg = '这道题有点绕，咱们看清楚刚才错在哪一步，再来 2 题肯定能拿下！'
  else if (kind === 'test_100') msg = '100 分！！我的好朋友是数学小侦探吧，我要立刻记进成长手账里！'
  else if (kind === 'test_90') msg = `考了 ${extra} 分！已经很强啦，看看失分分析，差的那几分其实你本来就会～`
  else if (kind === 'test_60') msg = `拿到 ${extra} 分及格啦！有几道难题被我们抓出来了，专挑那几道弄懂就进步一大截！`
  else msg = `这次 ${extra} 分没关系！试卷帮我们把不会的地方全找出来啦，咱们一道一道拿下它！`
  return `<div class="sakura-res"><div class="sr-pic">${myPrincess(52)}</div><div class="sr-txt"><b>${esc(S.petName)}悄悄说：</b>${msg}</div></div>`
}

// ---------------- 每天限 1 次 · 30 秒悄悄话 ----------------
let chatMoodPicked = null
function openSakuraChat() {
  SFX.tap()
  if (!sakuraCanChat()) {
    toast('💌 今天的悄悄话已经聊完啦，明天再来找我聊～')
    return
  }
  const mood = sakuraTodayMood()
  if (mood) { chatMoodPicked = mood; renderSakuraTopicStep(); return }
  const btns = SAKURA_MOODS.map(m => `<button class="mood-btn" onclick="pickSakuraMood('${m.id}')"><span>${m.icon}</span><b>${m.label}</b></button>`).join('')
  modal(`<div class="sakura-chat">
    <div class="sc-head">${myPrincess(76)}<div class="sc-name">💌 ${esc(S.petName)}的悄悄话</div><div class="small">每天只聊半分钟，不耽误你去闯关～</div></div>
    <p class="sc-q">薇薇，今天的心情是哪一种呀？</p>
    <div class="mood-grid">${btns}</div>
    <button class="btn ghost sm" style="margin-top:12px" onclick="closeModal()">待会儿再聊</button>
  </div>`)
}

function pickSakuraMood(id) {
  const m = SAKURA_MOODS.find(x => x.id === id)
  if (!m) return
  SFX.tap()
  const k = sakuraState(), d = today()
  k.moods = k.moods.filter(x => x.day !== d)
  k.moods.push({ day: d, date: shortDate(), id: m.id, icon: m.icon, label: m.label })
  if (k.moods.length > 30) k.moods.shift()
  addDiary(m.icon, `今天心情：${m.label}`, 'mood')
  chatMoodPicked = m
  save()
  renderSakuraTopicStep()
}

function renderSakuraTopicStep() {
  const k = sakuraState(), m = chatMoodPicked || sakuraTodayMood() || SAKURA_MOODS[0]
  const topic = SAKURA_TOPICS[k.topicIdx % SAKURA_TOPICS.length]
  const reply = sakuraPick(m.replies)
  const opts = topic.opts.map((o, idx) => `<button class="chat-opt" onclick="pickSakuraTopic(${idx})">${o.t}</button>`).join('')
  modal(`<div class="sakura-chat">
    <div class="sc-head">${myPrincess(72)}</div>
    <div class="sc-bubble">${m.icon} ${reply}</div>
    <p class="sc-q">${topic.q}</p>
    <div class="chat-opts">${opts}</div>
    <button class="btn ghost sm" style="margin-top:12px" onclick="closeModal()">待会儿再聊</button>
  </div>`)
}

function pickSakuraTopic(idx) {
  const k = sakuraState()
  const topic = SAKURA_TOPICS[k.topicIdx % SAKURA_TOPICS.length]
  const opt = topic.opts[idx] || topic.opts[0]
  SFX.good(1)
  k.lastChatDate = today()
  k.topicIdx = (k.topicIdx + 1) % SAKURA_TOPICS.length
  addDiary('💌', `${opt.t.replace(/^\S+\s*/, '')} — ${S.petName}：${opt.reply}`, 'chat')
  save()
  modal(`<div class="sakura-chat">
    <div class="sc-head">${myPrincess(78)}</div>
    <div class="sc-bubble">${opt.reply}</div>
    <p class="small" style="margin:10px 0 14px">📖 今天的悄悄话已经藏进「成长手账」啦，明天我们再聊新话题！</p>
    <button class="btn green" onclick="finishSakuraChat()">✨ 好啦，去冒险吧！</button>
  </div>`)
}

function finishSakuraChat() {
  closeModal()
  if (typeof tab !== 'undefined' && tab === 'map') render()
}

// ---------------- 成长手账（跨周永久保留） ----------------
function openSakuraDiary() {
  SFX.tap()
  const k = sakuraState()
  const moods = k.moods.slice(-7).reverse()
  const moodBar = moods.length
    ? `<div class="diary-moods"><span class="small">最近心情：</span>${moods.map(m => `<span class="dm-chip" title="${m.date} ${m.label}">${m.icon} <small>${m.date}</small></span>`).join('')}</div>`
    : `<div class="diary-moods"><span class="small">点「💌 悄悄话」就能记录每天的心情晴雨表啦～</span></div>`
  const list = k.diary.slice().reverse()
  const items = list.length
    ? `<div class="diary-list">${list.map(it => `<div class="diary-item"><span class="di-ic">${it.icon}</span><div class="di-bd"><div class="di-dt">${it.date}${it.time ? ' ' + it.time : ''}</div><div class="di-tx">${esc(it.text)}</div></div></div>`).join('')}</div>`
    : `<div class="small" style="padding:18px 8px">手账还是空白的呢～<br>聊一次「💌 悄悄话」、斩一次鬼或考一次试，小樱就会帮你记下精彩瞬间！</div>`
  modal(`<div class="sakura-diary">
    <h3>📖 ${esc(S.petName)}和薇薇的成长手账</h3>
    <div class="small" style="margin-bottom:8px">已记下 <b>${k.diary.length}</b> 个成长小瞬间（每周一不会清零哦 ✨）</div>
    ${moodBar}
    ${items}
    <button class="btn" style="margin-top:12px" onclick="closeModal()">合上手账</button>
  </div>`)
}
