// ============================================================
//  第十版：期末高频压轴难题扩充（严格不超纲：人教版三年级上册）
//  红线：仅使用表内除法（除数和商 2~9）、两三位数乘一位数、整数加减与同分母分数；
//  绝不出多位数除以一位数笔算、小数、负数、方程、面积、角度度数。
// ============================================================

// ---------------- 1. 第一单元 · 观察物体 ----------------
// 由正面图 + 上面图，反推最少 / 最多需要几个小正方体
function obsMinMax() {
  for (let g = 0; g < 120; g++) {
    const h = cubeModel(4, 9)
    const front = h[0].map((_, x) => Math.max(...h.map(r => r[x])))
    const top = VIEW.top(h)
    let min = 0, max = 0
    const colDetails = []
    for (let x = 0; x < front.length; x++) {
      const cnt = top.reduce((s, r) => s + r[x], 0)
      if (!cnt) continue
      const cMin = front[x] + (cnt - 1)
      const cMax = front[x] * cnt
      min += cMin
      max += cMax
      colDetails.push(`第 ${x + 1} 列：上面有 ${cnt} 格，正面最高 ${front[x]} 层 → 最少 ${front[x]}${cnt > 1 ? ' + ' + Array(cnt - 1).fill(1).join(' + ') : ''} = ${cMin} 个，最多 ${front[x]} × ${cnt} = ${cMax} 个`)
    }
    if (min === max) continue
    const askMin = Math.random() < 0.5
    const fig = `<div class="obsrow"><div class="small">从正面看${viewSvg(VIEW.front(h))}</div><div class="small">从上面看${viewSvg(top)}</div></div>`
    return input(
      'hard',
      `用小正方体搭一个立体图形，从正面和上面看到的形状如下。搭这个立体图形${askMin ? '最少' : '最多'}需要几个小正方体？`,
      askMin ? min : max,
      `先看上面图确定有几处位置，再按正面每列的最高层数来想：\n${colDetails.join('\n')}\n所以${askMin ? `最少需要 ${min}` : `最多需要 ${max}`} 个。\n⚠️ 易错：${askMin ? '每一列只要有 1 格放够最高层，同一列其他有方块的格子放 1 层就行。' : '同一列每个有方块的格子都叠到最高层，总数才会最多。'}`,
      fig,
      '个'
    )
  }
  return obsTopNum()
}

// ---------------- 2. 第二单元 · 混合运算 ----------------
// “将错就错”还原原算式压轴题
function mixWrongOrder() {
  const n = pick(NAMES)
  const t = R(0, 2)
  if (t === 0) {
    // 原本算 a + □ × b，错算成了 (a + □) × b = wrong（保证 wrong ÷ b <= 9，纯表内除法）
    const b = R(2, 9), a = R(2, 5), x = R(2, 9 - a), wrong = (a + x) * b, right = a + x * b
    return input(
      'hard',
      `${n}在计算 ${a} + □ × ${b} 时，弄错了运算顺序，先算加法再算乘法，结果得 ${wrong}。正确的得数是多少？`,
      right,
      `第1步 先用错误算法倒推 □：\n(${a} + □) × ${b} = ${wrong}\n${a} + □ = ${wrong} ÷ ${b} = ${a + x}\n□ = ${a + x} − ${a} = ${x}\n第2步 再按正确顺序算（先乘后加）：\n${a} + ${x} × ${b} = ${a} + ${x * b} = ${right}。\n⚠️ 易错：算出 □ = ${x} 还没做完，一定要代回原算式算正确结果！`
    )
  }
  if (t === 1) {
    // 原本算 (□ + a) ÷ b，忘了写括号，算成了 □ + a ÷ b = wrong
    const b = R(2, 8), k = R(2, 8), m = R(2, 9)
    if (m + k > 9) return mixWrongOrder()
    const a = b * k, box = b * m, wrong = box + k, right = m + k
    return input(
      'hard',
      `${n}在计算 (□ + ${a}) ÷ ${b} 时漏写了小括号，算成了 □ + ${a} ÷ ${b}，结果得 ${wrong}。正确的得数是多少？`,
      right,
      `第1步 按错误算式算，先算除法：${a} ÷ ${b} = ${k}。\n那么 □ + ${k} = ${wrong}，所以 □ = ${wrong} − ${k} = ${box}。\n第2步 代回有括号的正确算式：\n(${box} + ${a}) ÷ ${b} = ${box + a} ÷ ${b} = ${right}。`
    )
  }
  // 原本算 a − b × □，错先算减法：(a − b) × □ = wrong
  for (let g = 0; g < 60; g++) {
    const b = R(2, 8), d = R(3, 9), x = R(2, 8), a = b + d
    if (a <= b * x) continue
    const wrong = d * x, right = a - b * x
    return input(
      'hard',
      `${n}计算 ${a} − ${b} × □ 时先算了减法，算成了 (${a} − ${b}) × □ = ${wrong}。正确的得数是多少？`,
      right,
      `第1步 倒推 □：\n(${a} − ${b}) × □ = ${wrong}，也就是 ${d} × □ = ${wrong}，所以 □ = ${wrong} ÷ ${d} = ${x}。\n第2步 按正确顺序（先乘后减）计算：\n${a} − ${b} × ${x} = ${a} − ${b * x} = ${right}。`
    )
  }
  return mixFix()
}

// 连桶重 / 倒出一半压轴题
function mixWaterBucket() {
  const half = R(4, 15), bucket = R(2, 8), oil = half * 2, total = oil + bucket, left = half + bucket
  const thing = pick(['一桶油', '一桶水', '一瓶蜂蜜', '一桶牛奶'])
  const inner = thing.slice(2), cont = thing[1]
  const askBucket = Math.random() < 0.5
  const ans = askBucket ? bucket : oil
  return input(
    'hard',
    `${thing}连${cont}共重 ${total} 千克，倒出一半${inner}后，剩下的连${cont}共重 ${left} 千克。${askBucket ? `这个${cont}重` : `原来${inner}重`}多少千克？`,
    ans,
    `第1步 倒出的一半${inner}重：\n${total} − ${left} = ${half}（千克）\n第2步 原来整${cont}${inner}重：\n${half} × 2 = ${oil}（千克）${askBucket ? `\n第3步 ${cont}重：\n${total} − ${oil} = ${bucket}（千克）` : ''}\n⚠️ 易错：倒出一半${inner}时，${cont}的重量没有少，两次总重量的差就是一半${inner}的重量。`,
    null,
    '千克'
  )
}

// ---------------- 3. 第三单元 · 毫米、分米和千米 ----------------
// 木条 / 纸条重叠拼接求总长
function lenOverlap() {
  if (Math.random() < 0.5) {
    // 两根木条拼接（含厘米和毫米）
    const a = R(18, 45), b = R(16, 40), c = R(3, 9), ans = (a + b - c) * 10
    return input(
      'hard',
      `把两根长分别是 ${a} 厘米和 ${b} 厘米的木条钉成一根长木条，中间重叠钉在一起的部分长 ${c * 10} 毫米。钉好后的木条长多少毫米？`,
      ans,
      `先统一单位成毫米：\n${a} 厘米 = ${a * 10} 毫米，${b} 厘米 = ${b * 10} 毫米。\n两根接起来有 1 处重叠，总长要减去重叠的部分：\n${a * 10} + ${b * 10} − ${c * 10} = ${ans}（毫米）。\n⚠️ 易错：重叠部分被算了两次，一定要减去 1 次重叠的长度，并且别忘了把厘米换算成毫米。`,
      null,
      '毫米'
    )
  }
  // 三根同样长的木条接成一排
  const a = R(12, 30), c = R(2, 6), ans = a * 3 - c * 2
  return input(
    'hard',
    `把 3 根各长 ${a} 厘米的彩纸条连成一长条，每两根的接头处重叠 ${c} 厘米。连好后的彩纸条一共长多少厘米？`,
    ans,
    `3 根纸条连在一起，一共有 3 − 1 = 2 个接头（2 处重叠）。\n第1步 3 根一共：${a} × 3 = ${a * 3}（厘米）\n第2步 减去 2 处重叠：${c} × 2 = ${c * 2}（厘米）\n第3步 总长：${a * 3} − ${c * 2} = ${ans}（厘米）。\n⚠️ 易错：3 根只有 2 个接头，不是 3 个！`,
    null,
    '厘米'
  )
}

// 直线上的距离（两侧 vs 同侧，最远 vs 最近）
function lenHomeDist() {
  const d1 = R(4, 16) * 50
  let d2 = R(4, 16) * 50
  while (d2 === d1) d2 = R(4, 16) * 50
  const maxD = d1 + d2, minD = Math.abs(d1 - d2)
  const askMax = Math.random() < 0.5
  const fig = `<svg viewBox="0 0 300 76" class="fig wide"><line x1="20" y1="42" x2="280" y2="42" stroke="#4a5bd4" stroke-width="3"/><circle cx="150" cy="42" r="6" fill="#ff9f1c"/><text x="150" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#c25e00">🏫 学校</text><circle cx="65" cy="42" r="5" fill="#2bb673"/><text x="65" y="66" text-anchor="middle" font-size="13" fill="#333">小明家(${d1}米)</text><circle cx="235" cy="42" r="5" fill="#e8505b"/><text x="235" y="66" text-anchor="middle" font-size="13" fill="#333">小红家(${d2}米)</text></svg>`
  if (Math.random() < 0.5) {
    return choice(
      'hard',
      `小明家、小红家和学校都在同一条笔直的马路边。小明家离学校 ${d1} 米，小红家离学校 ${d2} 米。小明家和小红家相距多少米？`,
      `${maxD}米 或 ${minD}米`,
      [`${maxD}米 或 ${minD}米`, `一定是 ${maxD}米`, `一定是 ${minD}米`, `${maxD + 100}米 或 ${minD}米`],
      `有两种情况：\n① 两家在学校的左右两边（两侧）：${d1} + ${d2} = ${maxD}（米）\n② 两家在学校的同一边（同侧）：${Math.max(d1, d2)} − ${Math.min(d1, d2)} = ${minD}（米）\n⚠️ 易错：只写一种情况会丢分！`,
      fig
    )
  }
  return input(
    'hard',
    `小明家、小红家和学校都在同一条笔直的马路边。小明家离学校 ${d1} 米，小红家离学校 ${d2} 米。小明家和小红家${askMax ? '最远' : '最近'}相距多少米？`,
    askMax ? maxD : minD,
    askMax
      ? `两家分别在学校的两边时最远：\n${d1} + ${d2} = ${maxD}（米）。`
      : `两家在学校的同一边时最近：\n${Math.max(d1, d2)} − ${Math.min(d1, d2)} = ${minD}（米）。`,
    null,
    '米'
  )
}

// ---------------- 4. 综合实践 · 曹冲称象的故事 ----------------
// 教材经典：合理派车 / 恰好运完（无空车）
function wtBoatPlan() {
  const big = pick([5, 6, 7]), small = pick([2, 3, 4])
  const x = R(2, 5), y = R(2, 6), T = big * x + small * y
  if (Math.random() < 0.5) {
    return input(
      'hard',
      `有 ${T} 吨煤要运走，大卡车每次运 ${big} 吨，小卡车每次运 ${small} 吨。先用大卡车运 ${x} 次，剩下的用小卡车运，小卡车还要运几次才能恰好运完？`,
      y,
      `第1步 大卡车 ${x} 次运走：${big} × ${x} = ${big * x}（吨）\n第2步 还剩：${T} − ${big * x} = ${T - big * x}（吨）\n第3步 小卡车要运：${T - big * x} ÷ ${small} = ${y}（次）。`,
      null,
      '次'
    )
  }
  const ans = `大车 ${x} 次，小车 ${y} 次`
  const wrongs = []
  const cands = [
    [x + 1, y], [x, y + 1], [x - 1, y], [x + 1, y - 1], [x - 1, y + 1], [x, Math.max(1, y - 1)]
  ]
  for (const [a, b] of cands) {
    if (a > 0 && b > 0 && big * a + small * b !== T && wrongs.length < 3) {
      const s = `大车 ${a} 次，小车 ${b} 次`
      if (!wrongs.includes(s)) wrongs.push(s)
    }
  }
  return choice(
    'hard',
    `用载重 ${big} 吨的大车和载重 ${small} 吨的小车运 ${T} 吨苹果，如果每次每辆车都装满，下面哪种方案能恰好运完？`,
    ans,
    [ans, ...wrongs],
    `把每种方案能运的总吨数算出来：\n✅ 大车 ${x} 次 + 小车 ${y} 次：${big} × ${x} + ${small} × ${y} = ${big * x} + ${small * y} = ${T}（吨），正好运完！\n⚠️ 考试时通常从大车次数开始列表一个个试。`
  )
}

// 水果等量替换消元压轴题
function wtFruitSwap() {
  const k1 = R(1, 3), d = R(2, 4), k2 = k1 + d
  const apple = pick([100, 150, 200, 250]), pine = pick([500, 600, 700, 800, 900])
  const w1 = pine + k1 * apple, w2 = pine + k2 * apple
  const askApple = Math.random() < 0.5
  return input(
    'hard',
    `1 个菠萝和 ${k1} 个同样的苹果一共重 ${w1} 克；1 个菠萝和 ${k2} 个同样的苹果一共重 ${w2} 克。1 个${askApple ? '苹果' : '菠萝'}重多少克？`,
    askApple ? apple : pine,
    `对比两次，菠萝没变，苹果多了 ${k2} − ${k1} = ${d} 个，重量多了 ${w2} − ${w1} = ${w2 - w1} 克：\n第1步 1 个苹果：${w2 - w1} ÷ ${d} = ${apple}（克）${askApple ? '' : `\n第2步 ${k1} 个苹果：${apple} × ${k1} = ${k1 * apple}（克）\n第3步 1 个菠萝：${w1} − ${k1 * apple} = ${pine}（克）`}。\n⚠️ 易错：先找两次“相差的部分”，就能消掉另一个未知的量。`,
    null,
    '克'
  )
}

// ---------------- 5. 第四单元 · 多位数乘一位数 ----------------
// 归一问题（正归一 + 反归一）
function mulGuiYi() {
  const a = R(3, 9), p = R(4, 9), tot = a * p
  const item = pick([
    ['本笔记本', '本', '元'],
    ['盒水彩笔', '盒', '元'],
    ['个面包', '个', '元'],
    ['支钢笔', '支', '元'],
  ])
  const thing = item[0].slice(1), unit = item[1]
  if (Math.random() < 0.55) {
    const k = R(12, 35)
    return input(
      'hard',
      `买 ${a} ${unit}${thing}花了 ${tot} 元。照这样计算，买 ${k} ${unit}同样的${thing}需要多少元？`,
      p * k,
      `先算出 1 ${unit}多少元（归一）：\n第1步 单价：${tot} ÷ ${a} = ${p}（元）\n第2步 ${k} ${unit}一共：${p} × ${k} = ${p * k}（元）。\n⚠️ 易错：“照这样计算”说明每${unit}的价钱不变，先用除法算出 1 ${unit}的价钱！`,
      null,
      '元'
    )
  }
  let k = R(4, 9)
  while (k === a) k = R(4, 9)
  const money = p * k
  return input(
    'hard',
    `买 ${a} ${unit}${thing}花了 ${tot} 元。照这样计算，${money} 元可以买多少${unit}这样的${thing}？`,
    k,
    `第1步 先求 1 ${unit}多少元：${tot} ÷ ${a} = ${p}（元）\n第2步 再算 ${money} 元能买几${unit}：${money} ÷ ${p} = ${k}（${unit}）。`,
    null,
    unit
  )
}

// 归总问题（严格表内乘除等价因数对）
const GUIZONG_PAIRS = [
  [2, 6, 3, 4], [2, 8, 4, 4], [2, 9, 3, 6], [3, 8, 4, 6], [4, 9, 6, 6]
]
function mulGuiZong() {
  const pair = pick(GUIZONG_PAIRS)
  const flip = Math.random() < 0.5
  const [a1, b1, a2, b2] = flip ? [pair[2], pair[3], pair[0], pair[1]] : pair
  const [x1, y1] = Math.random() < 0.5 ? [a1, b1] : [b1, a1]
  const [x2, y2] = Math.random() < 0.5 ? [a2, b2] : [b2, a2]
  const tot = x1 * y1, n = pick(NAMES)
  const scene = pick([
    [`${n}看一本故事书，每天看 ${x1} 页，${y1} 天正好看完。如果每天看 ${x2} 页，几天可以看完？`, y2, '天', `总页数：${x1} × ${y1} = ${tot}（页）`, `天数：${tot} ÷ ${x2} = ${y2}（天）`],
    [`买一批笔记本，每本 ${x1} 元，带的钱正好能买 ${y1} 本。如果改买每本 ${x2} 元的笔记本，可以买几本？`, y2, '本', `总钱数：${x1} × ${y1} = ${tot}（元）`, `本数：${tot} ÷ ${x2} = ${y2}（本）`],
    [`同学们排队做操，每排站 ${x1} 人，正好站了 ${y1} 排。如果每排站 ${x2} 人，可以站几排？`, y2, '排', `总人数：${x1} × ${y1} = ${tot}（人）`, `排数：${tot} ÷ ${x2} = ${y2}（排）`],
    [`把一批草莓装进礼盒，每盒装 ${x1} 颗，装了 ${y1} 盒。如果每盒装 ${x2} 颗，需要几个盒子？`, y2, '个', `草莓总数：${x1} × ${y1} = ${tot}（颗）`, `盒数：${tot} ÷ ${x2} = ${y2}（个）`],
  ])
  return input(
    'hard',
    scene[0],
    scene[1],
    `先用乘法算出“总数”（归总），总数不变：\n第1步 ${scene[3]}\n第2步 ${scene[4]}。`,
    null,
    scene[2]
  )
}

// 教材重点：用估算解决“够不够 / 坐得下吗”
function mulEstWord() {
  const k = R(3, 6)
  if (Math.random() < 0.5) {
    // 往大估就够
    const base = pick([100, 200, 300, 400, 500])
    const p = base - R(2, 7)
    const cap = base * k
    if (Math.random() < 0.5) {
      return choice(
        'hard',
        `游乐园门票每张 ${p} 元，买 ${k} 张带 ${cap} 元够吗？（用估算想一想）`,
        '够',
        ['够', '不够'],
        `把 ${p} 往大估成 ${base}：\n${base} × ${k} = ${cap}（元）。\n因为 ${p} < ${base}，所以 ${p} × ${k} 一定小于 ${cap}，带 ${cap} 元肯定够！`,
        null,
        true
      )
    }
    const ans = `把 ${p} 估成 ${base}，${base} × ${k} = ${cap}，一定够`
    return choice(
      'hard',
      `学校买 ${k} 个书柜，每个 ${p} 元，准备 ${cap} 元够吗？下面哪种估算最合理？`,
      ans,
      [
        ans,
        `把 ${p} 估成 ${base - 100}，结果一定不够`,
        `把 ${k} 估成 10，一定不够`,
        `不用算，肯定不够`,
      ],
      `判断“钱够不够”，要往大估：\n${p} < ${base}，${base} × ${k} = ${cap}，连往大估都不超过 ${cap}，实际花的钱更少，一定够！`
    )
  }
  // 往小估都不够
  const base = pick([100, 200, 300, 400])
  const p = base + R(3, 9)
  const cap = base * k
  return choice(
    'hard',
    `每辆大巴车要 ${p} 元，租 ${k} 辆车带 ${cap} 元够吗？（用估算想一想）`,
    '不够',
    ['够', '不够'],
    `把 ${p} 往小估成 ${base}：\n${base} × ${k} = ${cap}（元）。\n因为 ${p} > ${base}，所以 ${p} × ${k} 一定大于 ${cap}，连估小了都花了 ${cap} 元，实际一定不够！`,
    null,
    true
  )
}

// 多位数乘一位数 · 竖式谜（填方框，严格验证唯一解）
function mulVertBlank() {
  for (let g = 0; g < 160; g++) {
    const a = R(112, 899), k = R(3, 9), prod = a * k
    const s = String(a), pos = pick([0, 1]) // 挖空百位或十位
    const orig = +s[pos]
    const matches = []
    for (let d = pos === 0 ? 1 : 0; d <= 9; d++) {
      const cand = Number(s.slice(0, pos) + d + s.slice(pos + 1))
      if (cand * k === prod) matches.push(d)
    }
    if (matches.length !== 1 || matches[0] !== orig) continue
    const masked = s.slice(0, pos) + '□' + s.slice(pos + 1)
    const W = Math.max(masked.length, String(prod).length) + 1
    const vrow = (str, lead) => `<div class="vrow">${Array.from({ length: W }, (_, j) => {
      const r = W - 1 - j
      const ch = j === 0 && lead ? lead : r < str.length ? str[str.length - 1 - r] : ''
      return ch === '□' ? '<span class="vbox cur">□</span>' : `<span>${ch}</span>`
    }).join('')}</div>`
    const fig = `<div class="vert">${vrow(masked)}${vrow(String(k), '×')}<div class="vline"></div>${vrow(String(prod))}</div>`
    const placeName = pos === 0 ? '百位' : '十位'
    const carry1 = Math.floor((Number(s[2]) * k) / 10)
    return input(
      'hard',
      `竖式谜：下面的乘法竖式中，□ 里应填数字几？`,
      orig,
      `从个位开始逐步推算：\n个位：${s[2]} × ${k} = ${Number(s[2]) * k}${carry1 ? `，向十位进 ${carry1}` : ''}。\n${placeName}的 □ × ${k} 加上进位后，结合总积 ${prod} 就能推出 □ = ${orig}。\n验算：${a} × ${k} = ${prod} ✔。`,
      fig
    )
  }
  return u6Box()
}

// 买票 / 购物比方案（真最优枚举，不偷懒）
function mulTicketPlan() {
  if (Math.random() < 0.5) {
    // 买 m 送 1
    const m = R(3, 5), p = R(6, 15), groups = R(2, 3), rem = R(0, m - 1)
    const N = groups * (m + 1) + rem
    const payN = groups * m + rem, cost = payN * p
    const item = pick(['酸奶', '面包', '笔记本', '果汁'])
    return input(
      'hard',
      `超市搞活动，每盒${item} ${p} 元，“买 ${m} 送 1”。妈妈要买 ${N} 盒，最少需要付多少元？`,
      cost,
      `“买 ${m} 送 1”就是付 ${m} 盒的钱可以得到 ${m} + 1 = ${m + 1} 盒（1 组）：\n第1步 看有几组：${N} ÷ ${m + 1} = ${groups}（组）${rem ? `…… ${rem}（盒）` : ''}\n第2步 实际付钱的盒数：${groups} × ${m}${rem ? ` + ${rem}` : ''} = ${payN}（盒）\n第3步 最少花钱：${payN} × ${p} = ${cost}（元）。\n⚠️ 易错：余下的 ${rem} 盒不够“买 ${m} 送 1”，不能白送。`,
      null,
      '元'
    )
  }
  // 景区门票：成人、儿童、5人及以上团体票
  for (let g = 0; g < 60; g++) {
    const ap = pick([80, 90, 100, 120]), cp = ap / 2, gp = pick([50, 60, 70])
    if (gp <= cp || gp >= ap) continue
    const adult = R(2, 4), child = R(2, 6)
    if (adult + child < 5) continue
    // 方案1：分开买
    const c1 = adult * ap + child * cp
    // 方案2：全部买团体票
    const c2 = (adult + child) * gp
    // 方案3：5人凑团体票（大人全进团体，不够5人用部分小孩凑），剩下小孩买儿童票
    const teamN = Math.max(5, adult), restChild = adult + child - teamN
    const c3 = adult < 5 && restChild > 0 ? teamN * gp + restChild * cp : Infinity
    const best = Math.min(c1, c2, c3)
    const tipLines = [
      `分别算出几种买法一共要多少元：`,
      `① 分开买（${adult} 张成人 + ${child} 张儿童）：${adult} × ${ap} + ${child} × ${cp} = ${adult * ap} + ${child * cp} = ${c1}（元）`,
      `② 全买团体票（${adult + child} 人）：${adult + child} × ${gp} = ${c2}（元）`,
    ]
    if (c3 < Infinity) {
      const addChild = teamN - adult
      tipLines.push(`③ 凑团体票（${adult} 个大人 + ${addChild} 个小孩买 5 张团体票，剩下 ${restChild} 个小孩买儿童票）：5 × ${gp} + ${restChild} × ${cp} = ${teamN * gp} + ${restChild * cp} = ${c3}（元）`)
    }
    tipLines.push(`比较一下，最少花 ${best} 元！\n⚠️ 易错：常常忘了“大人和部分小孩凑够 5 人买团体票，剩下小孩买儿童票”更省钱！`)
    return input(
      'hard',
      `动物园门票：成人票每张 ${ap} 元，儿童票每张 ${cp} 元，团体票（5 人及以上）每人 ${gp} 元。有 ${adult} 名老师带 ${child} 名同学去参观，怎样买票最省钱？最少花多少元？`,
      best,
      tipLines.join('\n'),
      null,
      '元'
    )
  }
  return u6Price()
}

// ---------------- 6. 第五单元 · 线和角 ----------------
// 折纸与剪角压轴题
const ANGLE_FOLD_BANK = [
  ['一张长方形纸，用剪刀沿一条直线剪去一个角，剩下的图形最多有几个角？', 5, '从两条邻边中间斜着剪去一个角，原来的 4 个角去掉 1 个，但又新多出 2 个角：4 − 1 + 2 = 5（个）。\n⚠️ 剪角有 3 种剪法，分别剩 3 个、4 个或 5 个角，最多是 5 个！', '个'],
  ['一张长方形纸，用剪刀沿一条直线剪去一个角，剩下的图形最少有几个角？', 3, '沿着长方形的对角线剪去一半，剩下的是三角形，有 3 个角，这是最少的。', '个'],
  ['把一张正方形纸沿对角线对折一次，得到的图形里有几个锐角？', 2, '沿对角线对折后得到一个三角形，原来正方形的 1 个直角还在，另外 2 个角被平分成了 2 个锐角。', '个'],
  ['在一张长方形纸上画一条对角线，把它分成两个三角形，这时一共有几个直角？', 2, '长方形原来有 4 个直角，画对角线后其中 2 个直角被分成了锐角，只有另外 2 个直角还是直角。', '个'],
  ['在一张长方形纸上画一条对角线，把它分成两个三角形，一共有几个锐角？', 4, '分出的两个三角形各有 2 个锐角和 1 个直角，2 × 2 = 4（个）锐角。', '个'],
]
function angleFold() {
  if (Math.random() < 0.72) {
    const [q, ans, tip, unit] = pick(ANGLE_FOLD_BANK)
    return input('hard', q, ans, tip, null, unit)
  }
  if (Math.random() < 0.5) {
    return choice(
      'hard',
      '用一副三角板里的一个直角和一个锐角拼在一起，拼出的角一定是什么角？',
      '钝角',
      ['锐角', '直角', '钝角', '都有可能'],
      '因为直角加上一个比 0 大、比直角小的锐角，一定比直角大，所以拼出来的一定是钝角！'
    )
  }
  return choice(
    'hard',
    '把一个直角分成两个角，如果其中一个角是锐角，另一个角一定是（　）。',
    '锐角',
    ['锐角', '直角', '钝角', '无法判断'],
    '两个角合起来才是一个直角，所以其中每一个角都比直角小，一定是锐角！'
  )
}

// 线段中点与截取 / 倍数关系压轴题
function lineMidpoint() {
  if (Math.random() < 0.5) {
    const half = R(8, 25), b = R(2, half - 2), total = half * 2, ans = half - b
    return input(
      'hard',
      `一根长 ${total} 厘米的绳子，先剪去它的一半，再从剩下的里面剪去 ${b} 厘米。还剩多少厘米？`,
      ans,
      `第1步 剪去一半后还剩：${total} ÷ 2 = ${half}（厘米）\n第2步 再剪去 ${b} 厘米：${half} − ${b} = ${ans}（厘米）。`,
      null,
      '厘米'
    )
  }
  const ab = R(4, 12), k = R(2, 4), bc = ab * k, ac = ab + bc
  const fig = `<svg viewBox="0 0 300 68" class="fig wide"><line x1="30" y1="36" x2="270" y2="36" stroke="#4a5bd4" stroke-width="4"/><circle cx="30" cy="36" r="5" fill="#4a5bd4"/><circle cx="95" cy="36" r="5" fill="#e8505b"/><circle cx="270" cy="36" r="5" fill="#4a5bd4"/><text x="30" y="58" text-anchor="middle" font-size="14" font-weight="bold">A</text><text x="95" y="58" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8505b">B</text><text x="270" y="58" text-anchor="middle" font-size="14" font-weight="bold">C</text><text x="62" y="22" text-anchor="middle" font-size="13" fill="#333">${ab}厘米</text><text x="182" y="22" text-anchor="middle" font-size="13" fill="#e8505b">是AB的${k}倍</text></svg>`
  return input(
    'hard',
    `如图，点 B 在线段 AC 上，AB 长 ${ab} 厘米，BC 的长度是 AB 的 ${k} 倍。整条线段 AC 长多少厘米？`,
    ac,
    `第1步 先求 BC 的长度：${ab} × ${k} = ${bc}（厘米）\n第2步 再把两段合起来：AC = AB + BC = ${ab} + ${bc} = ${ac}（厘米）。`,
    fig,
    '厘米'
  )
}

// ---------------- 7. 第六单元 · 分数的初步认识 ----------------
// 对折再对折倒推原长
function fracFoldBack() {
  const times = pick([2, 3]), parts = times === 2 ? 4 : 8, seg = R(3, 9), total = parts * seg
  if (Math.random() < 0.55) {
    return input(
      'hard',
      `把一根彩带连续对折 ${times} 次后，量得每小段长 ${seg} 分米。这根彩带原来长多少分米？`,
      total,
      `对折 1 次分 2 段，对折 2 次分 4 段，对折 3 次分 8 段。\n对折 ${times} 次一共平均分成了 ${parts} 段：\n原来长：${seg} × ${parts} = ${total}（分米）。\n⚠️ 易错：${times === 2 ? '对折 2 次是分成 4 段，不是 2 段。' : '对折 3 次是 2 × 2 × 2 = 8 段，不是 6 段！'}`,
      null,
      '分米'
    )
  }
  const m = R(2, parts - 1), ans = seg * m
  return input(
    'hard',
    `一根长 ${total} 厘米的绳子，连续对折 ${times} 次后沿折痕剪开，拿走其中的 ${m} 段。一共拿走了多少厘米？`,
    ans,
    `连续对折 ${times} 次平均分成 ${parts} 段：\n第1步 每段长：${total} ÷ ${parts} = ${seg}（厘米）\n第2步 拿走 ${m} 段：${seg} × ${m} = ${ans}（厘米）。`,
    null,
    '厘米'
  )
}

// 整体不同，几分之一的实际数量也不同
function fracDiffWhole() {
  for (let g = 0; g < 80; g++) {
    const a = R(2, 5), b = R(2, 6), q1 = R(2, 6), q2 = R(3, 9)
    if (a === b) continue
    const n1 = a * q1, n2 = b * q2
    if (n1 === n2 || q1 === q2) continue
    // 故意尽量挑“分数大的那份，实际数量反而小”的反直觉情况
    if ((a < b && q1 > q2) && Math.random() < 0.7) continue
    const [x, y] = pick([['小明', '小红'], ['哥哥', '妹妹'], ['乐乐', '天天']])
    const [thing, unit, verb] = pick([['颗糖果', '颗', '吃'], ['张贴纸', '张', '用'], ['支彩笔', '支', '用']])
    const winner = q1 > q2 ? x : y, diff = Math.abs(q1 - q2)
    if (Math.random() < 0.5) {
      return choice(
        'hard',
        `${x}有 ${n1} ${thing}，${verb}掉了自己${thing.slice(1)}的 ${F(1, a)}；${y}有 ${n2} ${thing}，${verb}掉了自己${thing.slice(1)}的 ${F(1, b)}。谁${verb}得多？`,
        winner,
        [x, y, '一样多'],
        `两人的总数（整体）不一样，不能直接比分数大小，要先分别算出来：\n${x}：${n1} ÷ ${a} = ${q1}（${unit}）\n${y}：${n2} ÷ ${b} = ${q2}（${unit}）\n${Math.max(q1, q2)} > ${Math.min(q1, q2)}，所以${winner}${verb}得多！`,
        null,
        true
      )
    }
    return input(
      'hard',
      `${x}有 ${n1} ${thing}，${verb}了其中的 ${F(1, a)}；${y}有 ${n2} ${thing}，${verb}了其中的 ${F(1, b)}。${winner}比另一个人多${verb}了几${unit}？`,
      diff,
      `分别算出两人用了多少：\n${x}：${n1} ÷ ${a} = ${q1}（${unit}）\n${y}：${n2} ÷ ${b} = ${q2}（${unit}）\n相差：${Math.max(q1, q2)} − ${Math.min(q1, q2)} = ${diff}（${unit}）。\n⚠️ 易错：不能只看 1/${a} 和 1/${b} 谁大，要看各自的“整体”有多少。`,
      null,
      unit
    )
  }
  return fracOfSet()
}

// ============================================================
//  合并进各单元 hard 题池，并重新汇总「复习与关联」及 ALL_GENS
// ============================================================
const ADD6 = [
  { hard: [obsMinMax] },
  { hard: [mixWrongOrder, mixWaterBucket] },
  { hard: [lenOverlap, lenHomeDist] },
  { hard: [wtBoatPlan, wtFruitSwap] },
  { hard: [mulGuiYi, mulGuiZong, mulEstWord, mulVertBlank, mulTicketPlan] },
  { hard: [] },
  { hard: [angleFold, lineMidpoint] },
  { hard: [fracFoldBack, fracDiffWhole] },
]
ADD6.forEach((a, u) => { UNITS[u].hard = uniq(UNITS[u].hard.concat(a.hard)) })
UNITS[8].mid = uniq(UNITS.slice(0, 8).flatMap(U => U.mid))
UNITS[8].hard = uniq(UNITS.slice(0, 8).flatMap(U => U.hard))
UNITS.forEach((U, u) => {
  if (!U.mix) ['mid', 'hard'].forEach(kind => U[kind].forEach(f => {
    if (!ALL_GENS[f.name] || ALL_GENS[f.name].f !== f) ALL_GENS[f.name] = { f, u, kind }
  }))
})
