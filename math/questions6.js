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
//  第十一版补充：按新版人教版三上教材补齐观察物体/混合运算/线和角/编码难题
// ============================================================

// 1. 观察物体：加放 1 个小正方体视图变化 / 不变放法种数
function obsAddOne() {
  for (let g = 0; g < 80; g++) {
    const h = cubeModel(4, 7)
    const f0 = gk(VIEW.front(h)), l0 = gk(VIEW.left(h)), t0 = gk(VIEW.top(h))
    const cells = []
    h.forEach((r, y) => r.forEach((v, x) => { if (v > 0) cells.push([y, x]) }))
    if (Math.random() < 0.45) {
      return input(
        'hard',
        `要在下面的立体图形上再叠放 1 个小正方体（不能悬空在地面空白处），如果要求从上面看到的形状完全不变，一共有几种不同的放法？`,
        cells.length,
        `只要把小正方体叠放在原来已经有小正方体的位置顶上，从上面往下看就不会多出新的格子。\n数一数，底部一共占了 ${cells.length} 个格子，所以有 ${cells.length} 种放法。`,
        cubeSvg(h),
        '种'
      )
    }
    const [py, px] = pick(cells)
    const h2 = h.map(r => r.slice()); h2[py][px]++
    const same = []
    if (gk(VIEW.front(h2)) === f0) same.push('从正面看')
    if (gk(VIEW.left(h2)) === l0) same.push('从左面看')
    if (gk(VIEW.top(h2)) === t0) same.push('从上面看')
    if (same.length !== 1) continue
    const rowCols = h[py].map((v, x) => (v > 0 ? x : -1)).filter(x => x >= 0)
    const visIdx = rowCols.indexOf(px) + 1
    const rowName = h.length > 1 ? (py === 0 ? '前排' : '后排') : ''
    const pos = rowCols.length === 1 ? `${rowName}唯一的那一摞` : `${rowName}从左数第 ${visIdx} 摞`
    return choice(
      'hard',
      `如果把 1 个小正方体叠放在这个立体图形${pos}（图中红点标记处）的顶上，从哪个方向看到的形状一定不会变？`,
      same[0],
      ['从正面看', '从左面看', '从上面看', '三个方向都会变'],
      `新放的小正方体叠在原有方块的顶上，高度变高了但底面位置没多出来：\n所以「${same[0]}」的形状和原来完全一样！`,
      cubeSvg(h, null, [py, px]),
      true
    )
  }
  return obsViewCount()
}

// 2. 观察物体：墙角堆叠数总数（含被压住看不见的方块）
function obsHiddenCount() {
  const a = R(1, 2), b = R(1, 2)
  const c = a + R(1, 2), d = Math.max(b, c - R(0, 1))
  const h = [[a, b], [c, d]] // h[0] 前排, h[1] 后排
  const total = a + b + c + d
  const maxL = Math.max(a, b, c, d)
  const layers = []
  for (let z = 1; z <= maxL; z++) {
    const cnt = h.flat().filter(v => v >= z).length
    layers.push(`第 ${z} 层有 ${cnt} 个`)
  }
  return input(
    'hard',
    `数一数，下面这个立体图形一共用了多少个小正方体？（被压在下面的小正方体也要算进去哦！）`,
    total,
    `一层一层来数，就不会漏掉被挡住的小正方体：\n${layers.join('，')}。\n合起来一共有：${layers.map((_, i) => h.flat().filter(v => v >= i + 1).length).join(' + ')} = ${total}（个）。\n⚠️ 易错：第 2、3 层下面的空格里一定垫着小正方体，不能只数看得见的面！`,
    cubeSvg(h),
    '个'
  )
}

// 3. 观察物体（新版三上新增）：1-4-1 正方体展开图找相对面
function obsOppoFace() {
  const labels = pick([
    ['1', '2', '3', '4', '5', '6'],
    ['春', '夏', '秋', '冬', '花', '雪'],
    ['东', '南', '西', '北', '中', '发'],
    ['鼠', '牛', '虎', '兔', '龙', '蛇'],
  ])
  const arr = shuffle(labels) // [0..3] 中间横排4个, [4] 上, [5] 下
  const topCol = R(0, 3), botCol = R(0, 3)
  const s = 44, ox = 16, oy = 12
  const cells = [
    [topCol, 0, arr[4]],
    [0, 1, arr[0]], [1, 1, arr[1]], [2, 1, arr[2]], [3, 1, arr[3]],
    [botCol, 2, arr[5]],
  ]
  const pairs = [[0, 2], [2, 0], [1, 3], [3, 1], [4, 5], [5, 4]]
  const [askIdx, ansIdx] = pick(pairs)
  const rect = cells.map(([cx, cy, ch]) => {
    const x = ox + cx * s, y = oy + cy * s
    const hl = ch === arr[askIdx]
    return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${hl ? '#ffe7a8' : '#eef3ff'}" stroke="#4a5bd4" stroke-width="2.5"/><text x="${x + s / 2}" y="${y + s / 2 + 7}" text-anchor="middle" font-size="20" font-weight="bold" fill="${hl ? '#c25e00' : '#2b2d42'}">${ch}</text>`
  }).join('')
  const fig = `<svg viewBox="0 0 ${ox * 2 + 4 * s} ${oy * 2 + 3 * s}" class="fig wide" style="max-width:240px">${rect}</svg>`
  const ask = arr[askIdx], ans = arr[ansIdx]
  const opts = opts4(ans, arr.filter(x => x !== ask && x !== ans), () => pick(arr.filter(x => x !== ask)))
  const why = askIdx >= 4
    ? `中间横排 4 个面围成一圈，最上面（${arr[4]}）和最下面（${arr[5]}）折起来正好当上下盖子，所以「${ask}」和「${ans}」相对！`
    : `在一条直线上“隔一格就是相对面”：中间一排中「${arr[0]}」对「${arr[2]}」、「${arr[1]}」对「${arr[3]}」，所以「${ask}」和「${ans}」相对！`
  return choice(
    'hard',
    `这是一个正方体的展开图，把它折成正方体后，和「${ask}」相对的面是哪一个？`,
    ans,
    opts,
    `${why}\n⚠️ 小口诀：同排隔一格相对，上下两端相对。`,
    fig
  )
}

// 4. 混合运算：用去一半多几 / 少几倒推原数
function mixHalfBack() {
  const half = R(6, 18), a = R(2, Math.min(6, half - 2))
  const [thing, unit] = pick([['一盒糖果', '颗'], ['一篮苹果', '个'], ['一捆彩绳', '米'], ['一箱牛奶', '瓶']])
  if (Math.random() < 0.5) {
    const left = half - a
    return input(
      'hard',
      `${thing}，用去总数的一半多 ${a} ${unit}后，还剩下 ${left} ${unit}。原来一共有多少${unit}？`,
      half * 2,
      `用去“一半多 ${a} ${unit}”，剩下的就比一半少 ${a} ${unit}。\n第1步 先把多的 ${a} ${unit}补回去算出“一半”：${left} + ${a} = ${half}（${unit}）\n第2步 原来一共：${half} × 2 = ${half * 2}（${unit}）。\n⚠️ 易错：倒推时“多几”要加回去，“少几”要减掉！`,
      null,
      unit
    )
  }
  const left = half + a
  return input(
    'hard',
    `${thing}，用去总数的一半少 ${a} ${unit}后，还剩下 ${left} ${unit}。原来一共有多少${unit}？`,
    half * 2,
    `用去“一半少 ${a} ${unit}”，说明这 ${a} ${unit}没用掉、留在了剩下的里面。\n第1步 先把多留下的 ${a} ${unit}减去算出“一半”：${left} − ${a} = ${half}（${unit}）\n第2步 原来一共：${half} × 2 = ${half * 2}（${unit}）。`,
    null,
    unit
  )
}

// 5. 混合运算：24 点思考题
const MAKE24_BANK = [
  { e: '(5 + 3) × (9 ÷ 3)', nums: [5, 3, 9, 3], wrongs: ['5 + 3 × 9 ÷ 3', '(5 + 3) × 9 − 3', '5 × 3 + 9 ÷ 3'], blank: { tpl: '(5 + □) × (9 ÷ 3)', ans: 3, tip: '右边 9 ÷ 3 = 3，因为 8 × 3 = 24，所以左边 5 + □ = 8，□ = 3。' } },
  { e: '(4 + 8) × (6 ÷ 3)', nums: [4, 8, 6, 3], wrongs: ['4 + 8 × 6 ÷ 3', '(4 + 8) × 6 − 3', '4 × 8 − 6 ÷ 3'], blank: { tpl: '(4 + □) × (6 ÷ 3)', ans: 8, tip: '右边 6 ÷ 3 = 2，24 ÷ 2 = 12，所以 4 + □ = 12，□ = 8。' } },
  { e: '(9 − 5) × (2 + 4)', nums: [9, 5, 2, 4], wrongs: ['9 − 5 × 2 + 4', '(9 − 5) × 2 + 4', '9 − 5 + 2 × 4'], blank: { tpl: '(9 − □) × (2 + 4)', ans: 5, tip: '右边 2 + 4 = 6，24 ÷ 6 = 4，所以 9 − □ = 4，□ = 5。' } },
  { e: '(7 − 3) × (2 + 4)', nums: [7, 3, 2, 4], wrongs: ['7 − 3 × 2 + 4', '(7 − 3) × 2 + 4', '7 + 3 × 2 + 4'], blank: { tpl: '(□ − 3) × (2 + 4)', ans: 7, tip: '右边 2 + 4 = 6，24 ÷ 6 = 4，所以 □ − 3 = 4，□ = 7。' } },
  { e: '4 × (9 − 6 ÷ 2)', nums: [4, 9, 6, 2], wrongs: ['4 × 9 − 6 ÷ 2', '4 × (9 − 6) ÷ 2', '(4 × 9 − 6) ÷ 2'], blank: { tpl: '4 × (9 − □ ÷ 2)', ans: 6, tip: '24 ÷ 4 = 6，所以括号里 9 − □ ÷ 2 = 6，推出 □ ÷ 2 = 3，□ = 6。' } },
  { e: '3 × (7 + 5 − 4)', nums: [3, 7, 5, 4], wrongs: ['3 × 7 + 5 − 4', '3 × (7 − 5) + 4', '(3 + 7) × 5 − 4'], blank: { tpl: '3 × (7 + □ − 4)', ans: 5, tip: '24 ÷ 3 = 8，所以括号里 7 + □ − 4 = 8，即 3 + □ = 8，□ = 5。' } },
  { e: '6 × (8 − 2 − 2)', nums: [6, 8, 2, 2], wrongs: ['6 × 8 − 2 − 2', '6 × (8 − 2) − 2', '6 × 8 ÷ 2 − 2'], blank: { tpl: '6 × (□ − 2 − 2)', ans: 8, tip: '24 ÷ 6 = 4，所以 □ − 2 − 2 = 4，□ = 8。' } },
  { e: '(9 − 3) × (8 ÷ 2)', nums: [9, 3, 8, 2], wrongs: ['9 − 3 × 8 ÷ 2', '(9 − 3) × 8 − 2', '9 + 3 × 8 ÷ 2'], blank: { tpl: '(9 − 3) × (□ ÷ 2)', ans: 8, tip: '左边 9 − 3 = 6，24 ÷ 6 = 4，所以 □ ÷ 2 = 4，□ = 8。' } },
  { e: '2 × (7 + 8 − 3)', nums: [2, 7, 8, 3], wrongs: ['2 × 7 + 8 − 3', '2 × (7 + 8) − 3', '(2 + 7) × 8 − 3'], blank: { tpl: '2 × (7 + 8 − □)', ans: 3, tip: '24 ÷ 2 = 12，括号里 7 + 8 = 15，15 − □ = 12，所以 □ = 3。' } },
  { e: '(4 + 2) × (9 − 5)', nums: [4, 2, 9, 5], wrongs: ['4 + 2 × 9 − 5', '(4 + 2) × 9 − 5', '4 × 2 + 9 − 5'], blank: { tpl: '(4 + 2) × (□ − 5)', ans: 9, tip: '左边 4 + 2 = 6，24 ÷ 6 = 4，所以 □ − 5 = 4，□ = 9。' } },
]
function mixMake24() {
  const item = pick(MAKE24_BANK)
  if (Math.random() < 0.5) {
    return choice(
      'hard',
      `用 ${item.nums.join('、')} 这四个数算“24 点”，下面哪个综合算式的得数正好是 24？`,
      item.e,
      [item.e, ...item.wrongs],
      `记住先乘除后加减、有括号先算括号里：\n${item.e} = 24 ✔。\n其它三个算式按运算顺序算下来都不等于 24。`,
      null,
      false
    )
  }
  return input(
    'hard',
    `使算式 ${item.blank.tpl} = 24 成立，□ 里应该填几？`,
    item.blank.ans,
    item.blank.tip
  )
}

// 6. 混合运算：移多补少
function mixMoveEqual() {
  const [n1, n2] = pick([['小明', '小红'], ['哥哥', '弟弟'], ['乐乐', '天天']])
  const [thing, unit] = pick([['颗玻璃球', '颗'], ['张贴画', '张'], ['本连环画', '本']])
  if (Math.random() < 0.5) {
    const k = R(2, 9), b = R(6, 18), a = b + 2 * k
    return input(
      'hard',
      `${n1}有 ${a} ${thing}，${n2}有 ${b} ${thing}。${n1}给${n2}几${unit}后，两人的数量就一样多？`,
      k,
      `第1步 先看${n1}比${n2}多几${unit}：${a} − ${b} = ${a - b}（${unit}）\n第2步 把多出来的平均分成 2 份：${a - b} ÷ 2 = ${k}（${unit}）。\n⚠️ 易错：不能把多出来的全给对方，只能给多出来的一半！`,
      null,
      unit
    )
  }
  const k = R(3, 9)
  return input(
    'hard',
    `${n1}给了${n2} ${k} ${thing}后，两人的数量就一样多了。原来${n1}比${n2}多多少${unit}？`,
    k * 2,
    `${n1}自己少了 ${k} ${unit}，${n2}多了 ${k} ${unit}，两人拉齐了。\n所以原来相差：${k} × 2 = ${k * 2}（${unit}）。\n⚠️ 易错：不是多 ${k} ${unit}，而是多 2 个 ${k} ${unit}！`,
    null,
    unit
  )
}

// 7. 混合运算：成套买比单买每个便宜多少钱
function mixTwoStepDiff() {
  const k = R(3, 8), p2 = R(3, 8), p1 = p2 + R(2, 5), tot = k * p2
  const [item, unit] = pick([['酸奶', '瓶'], ['笔记本', '本'], ['面包', '个'], ['毛巾', '条']])
  return input(
    'hard',
    `一种${item}单买每${unit} ${p1} 元，整盒买 ${k} ${unit}一共 ${tot} 元。整盒买平均每${unit}比单买便宜多少元？`,
    p1 - p2,
    `第1步 先算整盒买平均每${unit}多少元：${tot} ÷ ${k} = ${p2}（元）\n第2步 再算便宜多少元：${p1} − ${p2} = ${p1 - p2}（元）。\n综合算式：${p1} − ${tot} ÷ ${k} = ${p1 - p2}（元）。`,
    null,
    '元'
  )
}

// 8. 线和角：网格上零歧义多边形数直角 / 锐角 / 钝角
const ANGLE_POLY_BANK = [
  {
    name: '直角梯形',
    pts: '40,30 130,30 220,130 40,130',
    counts: { 直: 2, 锐: 1, 钝: 1 },
    desc: '左边上下两个角沿着网格线，都是直角（2 个）；右上角张开比直角大，是钝角（1 个）；右下角比直角小，是锐角（1 个）。',
  },
  {
    name: '小房子五边形',
    pts: '130,20 220,85 220,145 40,145 40,85',
    counts: { 直: 2, 锐: 0, 钝: 3 },
    desc: '底部左右 2 个角沿着网格线，是直角（2 个）；两个屋檐和屋顶这 3 个角都比直角张得更大，全是钝角（3 个）；没有锐角（0 个）。',
  },
  {
    name: '切去一角的正方形',
    pts: '50,30 150,30 200,80 200,145 50,145',
    counts: { 直: 3, 锐: 0, 钝: 2 },
    desc: '左上、左下、右下保留了原来的 3 个直角；右上切开后多了 2 个比直角大的钝角；没有锐角（0 个）。',
  },
  {
    name: '平行四边形',
    pts: '85,35 225,35 175,135 35,135',
    counts: { 直: 0, 锐: 2, 钝: 2 },
    desc: '斜着歪过去：左下和右上 2 个角比直角小，是锐角；左上和右下 2 个角比直角大，是钝角；没有直角（0 个）。',
  },
]
function angleGridCount() {
  const g = pick(ANGLE_POLY_BANK)
  // 若屋顶高度设为更高，这里专门改一下第2个图的屋顶或只挑非0或明确写出网格
  let grid = ''
  for (let x = 20; x <= 240; x += 25) grid += `<line x1="${x}" y1="15" x2="${x}" y2="155" stroke="#e3e7f5" stroke-width="1"/>`
  for (let y = 15; y <= 155; y += 25) grid += `<line x1="20" y1="${y}" x2="240" y2="${y}" stroke="#e3e7f5" stroke-width="1"/>`
  const fig = `<svg viewBox="0 0 260 165" class="fig wide" style="max-width:260px">${grid}<polygon points="${g.pts}" fill="rgba(139,108,240,.14)" stroke="#4a5bd4" stroke-width="3" stroke-linejoin="round"/></svg>`
  const kind = pick(['直', '锐', '钝'])
  const ans = g.counts[kind]
  return input(
    'hard',
    `仔细观察下面这个图形，里面一共有几个${kind}角？（没有就填 0）`,
    ans,
    `${g.desc}\n所以${kind}角有 ${ans} 个。`,
    fig,
    '个'
  )
}

// 9. 线和角（新版三上重点）：两点之间线段最短 + 路程差
function lineShortestPath() {
  const d = R(20, 60) * 10
  const a = Math.round(d * 0.65 / 10) * 10, b = Math.round(d * 0.65 / 10) * 10 + R(2, 6) * 10
  const c = Math.round(d * 0.7 / 10) * 10 + R(1, 5) * 10, e = Math.round(d * 0.7 / 10) * 10 + R(4, 9) * 10
  const topLen = a + b, botLen = c + e
  if (topLen === botLen || topLen <= d || botLen <= d) return lineShortestPath()
  const maxLen = Math.max(topLen, botLen)
  const fig = `<svg viewBox="0 0 300 135" class="fig wide">
    <polyline points="40,68 150,22 260,68" fill="none" stroke="#ff9f1c" stroke-width="3" stroke-dasharray="6 4"/>
    <line x1="40" y1="68" x2="260" y2="68" stroke="#2bb673" stroke-width="4"/>
    <polyline points="40,68 150,114 260,68" fill="none" stroke="#8b6cf0" stroke-width="3" stroke-dasharray="6 4"/>
    <circle cx="40" cy="68" r="6" fill="#4a5bd4"/><circle cx="260" cy="68" r="6" fill="#e8505b"/>
    <text x="24" y="72" font-size="13" font-weight="bold" fill="#2b2d42">学校</text>
    <text x="268" y="72" font-size="13" font-weight="bold" fill="#2b2d42">公园</text>
    <text x="86" y="34" font-size="12" fill="#c25e00">${a}米</text>
    <text x="194" y="34" font-size="12" fill="#c25e00">${b}米</text>
    <text x="150" y="61" text-anchor="middle" font-size="13" font-weight="bold" fill="#157a4a">中路 ${d}米</text>
    <text x="86" y="108" font-size="12" fill="#6447c9">${c}米</text>
    <text x="194" y="108" font-size="12" fill="#6447c9">${e}米</text>
  </svg>`
  if (Math.random() < 0.6) {
    return input(
      'hard',
      `从学校到公园有 3 条路可以走。走最近的那条路比走最远的那条路少走多少米？`,
      maxLen - d,
      `分别算出三条路的长度：\n上路：${a} + ${b} = ${topLen}（米）\n中路（线段）：${d}（米）\n下路：${c} + ${e} = ${botLen}（米）\n两点之间线段最短，最近是 ${d} 米，最远是 ${maxLen} 米：\n少走：${maxLen} − ${d} = ${maxLen - d}（米）。`,
      fig,
      '米'
    )
  }
  return choice(
    'hard',
    `从学校到公园的三条路中，中间这条笔直的路一定最近，因为什么数学道理？`,
    '两点之间线段最短',
    ['两点之间线段最短', '经过两点可以画无数条直线', '线段有两个端点', '直线比折线好看'],
    '连接两点的所有连线中，线段是最短的，这叫“两点之间线段最短”。',
    fig
  )
}

// 10. 数字编码：多线索推算编号
function codeMultiClue() {
  const g1 = R(2, 5), c1 = R(1, 7), s1 = R(1, 25), sex1 = pick([1, 2])
  const dc = R(1, 3), ds = R(1, 6)
  const c2 = c1 + dc, s2 = s1 + ds, sex2 = sex1 === 1 ? 2 : 1
  const code1 = `${g1}${p2(c1)}${p2(s1)}${sex1}`
  const code2 = `${g1}${p2(c2)}${p2(s2)}${sex2}`
  const [n1, n2] = pick([['小明', '小红'], ['乐乐', '笑笑'], ['天天', '朵朵']])
  return input(
    'hard',
    `学校运动会运动员的 6 位编号规则是：第 1 位表示年级，第 2～3 位表示班级，第 4～5 位表示座号，第 6 位表示性别（1 表示男，2 表示女）。\n${n1}的编号是 ${code1}。${n2}和${n1}同年级，班级比${n1}多 ${dc} 班，座号比${n1}大 ${ds} 号，性别和${n1}不同。${n2}的编号是多少？`,
    code2,
    `一位一位按规则推：\n① 年级不变：还是 ${g1}\n② 班级：${c1} + ${dc} = ${c2} 班 → 两位写成 ${p2(c2)}\n③ 座号：${s1} + ${ds} = ${s2} 号 → 两位写成 ${p2(s2)}\n④ 性别：${n1}是 ${sex1}（${sex1 === 1 ? '男' : '女'}），${n2}不同，所以是 ${sex2}（${sex2 === 1 ? '男' : '女'}）\n合起来是：${code2}。${c2 < 10 || s2 < 10 ? '\n⚠️ 易错：班级和座号都是两位数，不满 10 前面要补 0！' : ''}`
  )
}

// ============================================================
//  第8单元「复习与关联」新增：三位数加减法竖式与验算（严格不超纲）
// ============================================================
function revAddVert() {
  let a, b
  do { a = R(156, 589); b = R(127, 399) } while (a + b >= 1000 || ((a % 10 + b % 10 < 10) && ((a / 10 | 0) % 10 + (b / 10 | 0) % 10 < 10)))
  return vertical('mid', a, b, '+')
}
function revSubVert() {
  let a, b
  do { a = R(412, 965); b = R(128, a - 105) } while (Math.floor(a / 10) % 10 === 0 || a % 10 === 0 || ((a % 10 >= b % 10) && ((a / 10 | 0) % 10 >= (b / 10 | 0) % 10)))
  return vertical('mid', a, b, '-')
}
function revAddSubCheck() {
  let a, b
  do { a = R(215, 585); b = R(125, 385) } while (a + b >= 1000 || a === b)
  const s = a + b
  if (Math.random() < 0.5) {
    const ans = `${a} + ${b}`
    return choice(
      'mid',
      `计算 ${s} − ${b} = ${a} 后，下面哪个算式可以用来验算？`,
      ans,
      [ans, `${s} + ${b}`, `${a} − ${b}`, `${s} + ${a}`],
      `减法的验算方法：差 + 减数 = 被减数。\n这里差是 ${a}，减数是 ${b}，被减数是 ${s}，\n所以用 ${a} + ${b}，看看是不是等于 ${s}。`
    )
  }
  const ans = `${s} − ${b}`
  const wrongDiff = a > b ? `${a} − ${b}` : `${b} − ${a}`
  return choice(
    'mid',
    `计算 ${a} + ${b} = ${s} 后，下面哪个算式可以用来验算？`,
    ans,
    [ans, `${s} + ${b}`, `${s} + ${a}`, wrongDiff],
    `加法的验算方法：和 − 一个加数 = 另一个加数。\n这里和是 ${s}，减去 ${b} 看是不是等于 ${a}，所以用 ${s} − ${b} 验算。`
  )
}
function revZeroSubVert() {
  let a, b
  do {
    a = Math.random() < 0.45 ? R(3, 9) * 100 : R(3, 9) * 100 + R(1, 8)
    b = R(118, Math.min(a - 65, 689))
  } while (b % 10 <= a % 10)
  return vertical('hard', a, b, '-')
}

// ============================================================
//  合并进各单元 hard 题池，并重新汇总「复习与关联」及 ALL_GENS
// ============================================================
const ADD6 = [
  { hard: [obsMinMax, obsAddOne, obsHiddenCount, obsOppoFace] },
  { hard: [mixWrongOrder, mixWaterBucket, mixHalfBack, mixMake24, mixMoveEqual, mixTwoStepDiff] },
  { hard: [lenOverlap, lenHomeDist] },
  { hard: [wtBoatPlan, wtFruitSwap] },
  { hard: [mulGuiYi, mulGuiZong, mulEstWord, mulVertBlank, mulTicketPlan] },
  { hard: [codeMultiClue] },
  { hard: [angleFold, lineMidpoint, angleGridCount, lineShortestPath] },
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
const REV_MID = [revAddVert, revSubVert, revAddSubCheck]
const REV_HARD = [revZeroSubVert]
UNITS[8].mid = uniq(UNITS[8].mid.concat(REV_MID))
UNITS[8].hard = uniq(UNITS[8].hard.concat(REV_HARD))
REV_MID.forEach(f => { ALL_GENS[f.name] = { f, u: 8, kind: 'mid' } })
REV_HARD.forEach(f => { ALL_GENS[f.name] = { f, u: 8, kind: 'hard' } })
