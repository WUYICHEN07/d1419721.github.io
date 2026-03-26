/**
 * ✨ 運勢占卜網站 - 資料與邏輯
 *
 * 【修改指南】
 *  - 占卜結果資料集中在 FORTUNE_DATA 陣列中
 *  - 每筆資料包含：name, emoji, subtitle, aspects（工作/學業/愛情/金錢）, quote
 *  - 只需修改 FORTUNE_DATA 即可更換主題與內容
 *  - CATEGORIES 為占卜類別，可自行增減
 */

// ===== 占卜類別 =====
const CATEGORIES = [
  { id: 'all', label: '✨ 綜合', desc: '綜合運勢' },
  { id: 'love', label: '💘 愛情', desc: '愛情運勢' },
  { id: 'career', label: '💼 事業', desc: '事業運勢' },
  { id: 'study', label: '📚 學業', desc: '學業運勢' },
  { id: 'money', label: '💰 財運', desc: '財運分析' },
];

// ===== 占卜結果資料（至少 12 種） =====
const FORTUNE_DATA = [
  {
    name: '大吉',
    emoji: '🌟',
    subtitle: '萬事如意，好運連連',
    aspects: {
      career: { text: '事業運勢大好！近期將有令人振奮的機會降臨，勇敢把握必有收穫。', stars: 5 },
      study:  { text: '思路清晰，學習效率極高，是挑戰新領域的最佳時機。', stars: 5 },
      love:   { text: '魅力四射的時期，單身者容易邂逅心動對象，有伴者甜蜜升溫。', stars: 5 },
      money:  { text: '財源廣進，投資理財都能取得不錯的回報，正財偏財皆順。', stars: 5 },
    },
    quote: '你就是自帶光芒的人，今天世界都在為你讓路！🚀',
  },
  {
    name: '中吉',
    emoji: '☀️',
    subtitle: '穩中求進，前景光明',
    aspects: {
      career: { text: '工作穩定推進中，保持當前節奏就能取得不錯的成績。', stars: 4 },
      study:  { text: '學習狀態良好，適合複習鞏固已有知識，打好基礎。', stars: 4 },
      love:   { text: '感情穩步發展，適合與另一半共同規劃未來的藍圖。', stars: 4 },
      money:  { text: '收入穩定，小有進帳，適合做長期的理財規劃。', stars: 4 },
    },
    quote: '穩穩地走，每一步都算數。你很棒的！☀️',
  },
  {
    name: '小吉',
    emoji: '🌈',
    subtitle: '小確幸不斷，心情愉悅',
    aspects: {
      career: { text: '日常工作順利，可能會收到來自同事或主管的正面回饋。', stars: 3 },
      study:  { text: '能在學習中找到小小的成就感，重點是享受過程。', stars: 3 },
      love:   { text: '生活中的小互動可能帶來微妙的心動感覺，留意身邊的人。', stars: 4 },
      money:  { text: '可能會有小驚喜進帳，例如意外的折扣或小禮物。', stars: 3 },
    },
    quote: '生活不必轟轟烈烈，小幸福就是最好的禮物 🌈',
  },
  {
    name: '吉',
    emoji: '🍀',
    subtitle: '好運相隨，心想事成',
    aspects: {
      career: { text: '職場上的努力將被看見，適合主動爭取表現機會。', stars: 4 },
      study:  { text: '頭腦靈活，理解力強，適合攻克有難度的課題。', stars: 4 },
      love:   { text: '桃花運不錯，主動出擊會有意想不到的好結果。', stars: 4 },
      money:  { text: '正財運佳，付出的努力即將看到金錢回報。', stars: 3 },
    },
    quote: '幸運之神正在向你眨眼，微笑回應就好 🍀',
  },
  {
    name: '末吉',
    emoji: '🌤️',
    subtitle: '先苦後甜，柳暗花明',
    aspects: {
      career: { text: '初期可能遇到小阻礙，但堅持下去會發現轉機就在不遠處。', stars: 3 },
      study:  { text: '遇到瓶頸別急躁，換個方法思考就能豁然開朗。', stars: 3 },
      love:   { text: '感情需要多一點耐心，溝通是解決問題的關鍵。', stars: 3 },
      money:  { text: '前期開銷較多，但後續會有回流，注意控制消費。', stars: 3 },
    },
    quote: '烏雲後面一定有太陽，再撐一下就到了 🌤️',
  },
  {
    name: '半吉',
    emoji: '🎭',
    subtitle: '喜憂參半，保持平常心',
    aspects: {
      career: { text: '工作中有好消息也有挑戰，靈活應對是關鍵。', stars: 3 },
      study:  { text: '某些科目表現亮眼，某些則需要更多時間。不要氣餒！', stars: 3 },
      love:   { text: '感情中有甜蜜也有小摩擦，互相理解就能度過。', stars: 3 },
      money:  { text: '收支基本平衡，避免衝動消費就能維持穩定。', stars: 3 },
    },
    quote: '人生就像天氣，有晴有雨才精彩 🎭',
  },
  {
    name: '小凶',
    emoji: '🌊',
    subtitle: '小有波折，沉著應對',
    aspects: {
      career: { text: '工作上可能遇到小麻煩，冷靜處理即可化解。', stars: 2 },
      study:  { text: '注意力容易分散，建議用番茄鐘等方法提高專注力。', stars: 2 },
      love:   { text: '容易因小事產生誤會，多站在對方角度想想。', stars: 2 },
      money:  { text: '注意不必要的支出，今天不太適合大額消費。', stars: 2 },
    },
    quote: '浪花越大，衝浪越爽。你可以的！🌊',
  },
  {
    name: '凶',
    emoji: '🌧️',
    subtitle: '暫時低迷，蓄力待發',
    aspects: {
      career: { text: '工作壓力較大，記得適時休息，不要硬撐。', stars: 2 },
      study:  { text: '學習效率偏低，不如先放鬆一下再重新出發。', stars: 2 },
      love:   { text: '感情稍有低潮，給彼此一些空間反而更好。', stars: 2 },
      money:  { text: '財運平平，守住錢包就是最好的策略。', stars: 2 },
    },
    quote: '下雨天才有資格期待彩虹，你值得更好的 🌧️',
  },
  {
    name: '大凶',
    emoji: '⚡',
    subtitle: '考驗來臨，逆風飛翔',
    aspects: {
      career: { text: '可能面對較大的工作挑戰，但這正是展現實力的時候！', stars: 1 },
      study:  { text: '學習上會遇到瓶頸，請記住：最難的時候往往離突破最近。', stars: 1 },
      love:   { text: '感情方面需要冷靜思考，衝動行事反而會讓事情更複雜。', stars: 1 },
      money:  { text: '財務上要特別謹慎，避免借貸和高風險投資。', stars: 1 },
    },
    quote: '暴風雨中走出來的人，都自帶王者光環 ⚡',
  },
  {
    name: '超大吉',
    emoji: '🏆',
    subtitle: '天選之人，所向披靡',
    aspects: {
      career: { text: '事業運爆棚！無論做什麼都能順利推進，升職加薪指日可待。', stars: 5 },
      study:  { text: '開掛般的學習狀態，過目不忘不是夢，考試全都穩穩的。', stars: 5 },
      love:   { text: '魅力爆表，走到哪裡都是焦點，感情甜度破表！', stars: 5 },
      money:  { text: '財運逆天，意想不到的財路可能出現，幸運值 MAX！', stars: 5 },
    },
    quote: '今天的你就是天選之人，快去買彩券吧！（誤）🏆',
  },
  {
    name: '桃花運',
    emoji: '🌸',
    subtitle: '桃花朵朵開，魅力無限大',
    aspects: {
      career: { text: '人際關係特別好，容易獲得貴人相助。', stars: 4 },
      study:  { text: '適合組隊學習，跟同學討論會有意外收穫。', stars: 3 },
      love:   { text: '桃花大爆發！身邊可能有人正在暗戀你，睜大眼睛看看！', stars: 5 },
      money:  { text: '好人緣帶來好財運，可能因為人脈而獲利。', stars: 3 },
    },
    quote: '被愛的人最美，而你值得被全世界寵愛 🌸',
  },
  {
    name: '財神到',
    emoji: '💎',
    subtitle: '財運亨通，荷包滿滿',
    aspects: {
      career: { text: '工作上可能有額外的獎金或加薪機會。', stars: 4 },
      study:  { text: '投入的學習成本即將獲得回報，繼續努力。', stars: 3 },
      love:   { text: '可以和伴侶一起規劃理財，增進感情又能存錢。', stars: 3 },
      money:  { text: '財運超旺！適合做理財規劃，正財偏財都有機會。', stars: 5 },
    },
    quote: '錢不是萬能的，但沒有錢是萬萬不能的。今天先享受有錢的感覺！💎',
  },
];

// ===== 全域狀態 =====
let selectedCategory = 'all';
let isAnimating = false;
let history = [];

// ===== DOM 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  renderCategories();
  bindEvents();
});

// ===== 繪製星空背景（Canvas） =====
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 4000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        direction: Math.random() > 0.5 ? 1 : -1,
      });
    }
  }

  function maybeAddShootingStar() {
    if (Math.random() < 0.003 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.4,
        len: Math.random() * 60 + 40,
        speed: Math.random() * 4 + 4,
        alpha: 1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 繪製星星
    for (const s of stars) {
      s.alpha += s.speed * s.direction;
      if (s.alpha >= 1 || s.alpha <= 0.2) s.direction *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 200, 255, ${s.alpha})`;
      ctx.fill();
    }

    // 繪製流星
    maybeAddShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - ss.len, ss.y - ss.len * 0.4);
      ctx.strokeStyle = `rgba(167, 139, 250, ${ss.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ss.x += ss.speed;
      ss.y += ss.speed * 0.4;
      ss.alpha -= 0.015;
      if (ss.alpha <= 0) shootingStars.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();
  window.addEventListener('resize', () => {
    resize();
    createStars();
  });
}

// ===== 渲染類別選擇器 =====
function renderCategories() {
  const container = document.getElementById('categoryPills');
  container.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'pill' + (cat.id === selectedCategory ? ' active' : '');
    btn.textContent = cat.label;
    btn.dataset.id = cat.id;
    btn.addEventListener('click', () => {
      selectedCategory = cat.id;
      document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    });
    container.appendChild(btn);
  });
}

// ===== 綁定事件 =====
function bindEvents() {
  document.getElementById('divineBtn').addEventListener('click', startDivination);
  document.getElementById('retryBtn').addEventListener('click', resetAndRetry);
}

// ===== 開始占卜 =====
function startDivination() {
  if (isAnimating) return;
  isAnimating = true;

  const btn = document.getElementById('divineBtn');
  btn.disabled = true;

  // 隱藏之前的結果
  document.getElementById('resultSection').classList.remove('active');
  document.getElementById('historySection').classList.remove('active');

  // 顯示動畫
  const animDiv = document.getElementById('diviningAnimation');
  animDiv.classList.add('active');

  // 繪製水晶球動畫
  drawCrystalBall();

  // 延遲後顯示結果
  setTimeout(() => {
    animDiv.classList.remove('active');
    showResult();
    btn.disabled = false;
    isAnimating = false;
  }, 2200);
}

// ===== 繪製水晶球 Canvas =====
function drawCrystalBall() {
  const canvas = document.getElementById('crystalBallCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width = 100;
  const h = canvas.height = 100;
  const cx = w / 2, cy = h / 2, radius = 38;
  let frame = 0;
  const totalFrames = 132; // ~2.2s at 60fps

  function animate() {
    if (frame >= totalFrames) return;
    ctx.clearRect(0, 0, w, h);

    const t = frame / totalFrames;

    // 外圈光暈
    const glow = ctx.createRadialGradient(cx, cy, radius * 0.5, cx, cy, radius * 1.3);
    glow.addColorStop(0, `rgba(167, 139, 250, ${0.2 + Math.sin(t * Math.PI * 4) * 0.15})`);
    glow.addColorStop(1, 'rgba(167, 139, 250, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 球體
    const grad = ctx.createRadialGradient(cx - 8, cy - 10, 5, cx, cy, radius);
    grad.addColorStop(0, `rgba(200, 180, 255, ${0.6 + Math.sin(t * Math.PI * 6) * 0.3})`);
    grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.4)');
    grad.addColorStop(1, 'rgba(30, 20, 80, 0.8)');
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // 內部漂浮粒子
    for (let i = 0; i < 6; i++) {
      const angle = (t * Math.PI * 2) + (i * Math.PI / 3);
      const dist = radius * 0.5 * (0.5 + Math.sin(t * Math.PI * 3 + i) * 0.5);
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist;
      const pr = 1.5 + Math.sin(t * Math.PI * 4 + i) * 1;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(251, 191, 36, ${0.4 + Math.sin(t * Math.PI * 5 + i) * 0.4})`;
      ctx.fill();
    }

    // 高光
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 12, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fill();

    // 底座
    ctx.beginPath();
    ctx.ellipse(cx, cy + radius + 4, radius * 0.6, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(100, 80, 160, 0.5)';
    ctx.fill();

    frame++;
    requestAnimationFrame(animate);
  }

  animate();
}

// ===== 顯示結果 =====
function showResult() {
  const fortune = FORTUNE_DATA[Math.floor(Math.random() * FORTUNE_DATA.length)];
  const categoryInfo = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];

  // 結果頭部
  document.getElementById('resultEmoji').textContent = fortune.emoji;
  document.getElementById('resultTitle').textContent = fortune.name;
  document.getElementById('resultSubtitle').textContent =
    `${categoryInfo.desc} ─ ${fortune.subtitle}`;

  // 運勢方面
  const aspectsContainer = document.getElementById('fortuneAspects');
  aspectsContainer.innerHTML = '';

  const aspectConfig = [
    { key: 'career', icon: '💼', label: '事業運' },
    { key: 'study', icon: '📚', label: '學業運' },
    { key: 'love', icon: '💘', label: '愛情運' },
    { key: 'money', icon: '💰', label: '財運' },
  ];

  // 如果選了特定類別，把那個類別放在最前面
  if (selectedCategory !== 'all') {
    const idx = aspectConfig.findIndex(a => a.key === selectedCategory);
    if (idx > 0) {
      const item = aspectConfig.splice(idx, 1)[0];
      aspectConfig.unshift(item);
    }
  }

  aspectConfig.forEach(conf => {
    const data = fortune.aspects[conf.key];
    const div = document.createElement('div');
    div.className = 'aspect';
    div.innerHTML = `
      <div class="aspect-icon">${conf.icon}</div>
      <div class="aspect-content">
        <div class="aspect-label">${conf.label}</div>
        <div class="aspect-text">${data.text}</div>
        <div class="aspect-stars">${renderStars(data.stars)}</div>
      </div>
    `;
    aspectsContainer.appendChild(div);
  });

  // 結語
  document.getElementById('resultQuote').textContent = fortune.quote;

  // 顯示結果區
  const resultSection = document.getElementById('resultSection');
  resultSection.classList.add('active');
  resultSection.style.animation = 'none';
  // 觸發 reflow
  void resultSection.offsetHeight;
  resultSection.style.animation = '';

  // 記錄歷史
  history.unshift({
    name: fortune.name,
    emoji: fortune.emoji,
    category: categoryInfo.label,
  });
  if (history.length > 5) history.pop();
  renderHistory();

  // 滾動到結果
  setTimeout(() => {
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ===== 渲染星等 =====
function renderStars(count) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star${i <= count ? ' filled' : ''}">★</span>`;
  }
  return html;
}

// ===== 渲染歷史 =====
function renderHistory() {
  if (history.length === 0) return;
  const section = document.getElementById('historySection');
  const list = document.getElementById('historyList');
  list.innerHTML = '';
  history.forEach(h => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML = `
      <span class="h-emoji">${h.emoji}</span>
      <span class="h-name">${h.name}</span>
      <span class="h-category">${h.category}</span>
    `;
    list.appendChild(div);
  });
  section.classList.add('active');
}

// ===== 重新占卜 =====
function resetAndRetry() {
  document.getElementById('resultSection').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => startDivination(), 400);
}
