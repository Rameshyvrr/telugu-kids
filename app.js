// ============================================================
//  TELUGU KIDS LEARNING APP — Main Script
// ============================================================

// ── State ──────────────────────────────────────────────────
let totalScore      = 0;
let currentTab      = 'vowels';
let modalData       = [];
let modalIndex      = 0;
let currentQuiz     = [];
let quizIndex       = 0;
let quizScore       = 0;
let quizActive      = false;
let traceLetterIdx  = 0;
let traceLetters    = [];
let isDrawing       = false;
let lastX = 0, lastY = 0;
let synth           = window.speechSynthesis;
let currentSpeaking = null;

// ── Speech Synthesis ────────────────────────────────────────
function speak(text, lang = 'te-IN', rate = 0.8) {
  if (synth.speaking) synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang  = lang;
  utter.rate  = rate;
  utter.pitch = 1.1;
  // Try Telugu voice, fall back to en-IN, then default
  const voices = synth.getVoices();
  const teVoice = voices.find(v => v.lang.startsWith('te')) ||
                  voices.find(v => v.lang.startsWith('hi')) ||
                  voices.find(v => v.lang.startsWith('en-IN'));
  if (teVoice) utter.voice = teVoice;
  synth.speak(utter);
  return utter;
}

// Romanized pronunciation helper (speak it phonetically)
function speakRoman(roman) {
  if (synth.speaking) synth.cancel();
  const map = {
    'ka':'kuh', 'kha':'khah', 'ga':'guh', 'gha':'ghah', 'nga':'nguh',
    'cha':'chuh', 'chha':'chhah', 'ja':'juh', 'jha':'jhah', 'nya':'nyuh',
    'ta':'tuh', 'tha':'thah', 'da':'duh', 'dha':'dhah', 'na':'nuh',
    'pa':'puh', 'pha':'phah', 'ba':'buh', 'bha':'bhah', 'ma':'muh',
    'ya':'yuh', 'ra':'ruh', 'la':'luh', 'va':'vuh',
    'sha':'shah', 'sha2':'shah', 'sa':'suh', 'ha':'huh',
    'la2':'luh', 'ksha':'kshah', 'rra':'rruh',
    'a':'ah', 'aa':'aah', 'i':'ih', 'ee':'eeh', 'u':'uh', 'oo':'ooh',
    'ru':'roo', 'e':'eh', 'ae':'ayh', 'ai':'eye', 'o':'oh', 'au':'ow',
    'am':'um', 'ah':'ah', 'an':'un',
    'zero':'zero', 'one':'one', 'two':'two', 'three':'three',
    'four':'four', 'five':'five', 'six':'six', 'seven':'seven',
    'eight':'eight', 'nine':'nine', 'ten':'ten',
  };
  const pron = map[roman] || roman;
  const utter = new SpeechSynthesisUtterance(pron);
  utter.lang  = 'en-US';
  utter.rate  = 0.7;
  utter.pitch = 1.2;
  synth.speak(utter);
}

function playLetterSound(letterData, cardEl) {
  // Play Telugu letter text + romanized pronunciation
  speak(letterData.letter || letterData.digit, 'te-IN', 0.7);
  setTimeout(() => speakRoman(letterData.sound || letterData.roman), 1000);

  if (cardEl) {
    cardEl.classList.add('playing');
    setTimeout(() => cardEl.classList.remove('playing'), 600);
  }
  addScore(1);
}

// ── Score ───────────────────────────────────────────────────
function addScore(n) {
  totalScore += n;
  document.getElementById('totalScore').textContent = totalScore;
  document.getElementById('totalScore').parentElement.style.animation = 'none';
  requestAnimationFrame(() => {
    document.getElementById('totalScore').parentElement.style.animation = '';
  });
}

// ── Background Animation ─────────────────────────────────────
function initBgBubbles() {
  const container = document.getElementById('bgBubbles');
  const colors = ['#FFD700','#FF6B9D','#56CCF2','#6BCB77','#A855F7','#FB923C'];
  for (let i = 0; i < 20; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 40 + Math.random() * 120;
    b.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${8+Math.random()*14}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(b);
  }
}

function initHeaderStars() {
  const container = document.getElementById('headerStars');
  const emojis = ['⭐','✨','🌟','💫','🌸'];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span');
    s.className = 'star-item';
    s.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    s.style.cssText = `
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      animation-delay:${Math.random()*2}s;
      animation-duration:${1.5+Math.random()*2}s;
    `;
    container.appendChild(s);
  }
}

// ── Tabs ────────────────────────────────────────────────────
function switchTab(tabName) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  currentTab = tabName;
  if (synth.speaking) synth.cancel();
}

// ── Build Grids ──────────────────────────────────────────────
function buildLetterCard(data, idx, dataset) {
  const card = document.createElement('div');
  card.className = 'letter-card';
  card.style.setProperty('--card-color', data.color);
  card.innerHTML = `
    <div class="card-emoji">${data.emoji || '🔊'}</div>
    <span class="card-letter">${data.letter || data.digit}</span>
    <div class="card-roman">${data.roman}</div>
    <span class="card-sound-icon">🔊</span>
  `;
  card.addEventListener('click', () => {
    playLetterSound(data, card);
    openModal(dataset, idx);
  });
  return card;
}

function buildVowelsGrid() {
  const grid = document.getElementById('vowelsGrid');
  VOWELS.forEach((v, i) => grid.appendChild(buildLetterCard(v, i, VOWELS)));
}

function buildConsonantsGrid() {
  const grid = document.getElementById('consonantsGrid');
  CONSONANTS.forEach((c, i) => grid.appendChild(buildLetterCard(c, i, CONSONANTS)));
}

function buildNumbersGrid() {
  const grid = document.getElementById('numbersGrid');
  NUMBERS.forEach((n, i) => {
    const card = document.createElement('div');
    card.className = 'number-card';
    card.style.setProperty('--card-color', n.color);
    card.innerHTML = `
      <div class="num-emoji">${n.emoji}</div>
      <div class="num-telugu">${n.digit}</div>
      <div class="num-english">${n.english}</div>
      <div class="num-roman">${n.roman}</div>
      <div class="num-meaning">${n.meaning}</div>
    `;
    card.addEventListener('click', () => {
      playLetterSound(n, card);
      card.classList.add('playing');
      setTimeout(() => card.classList.remove('playing'), 600);
    });
    grid.appendChild(card);
  });
}

// ── Modal ───────────────────────────────────────────────────
function openModal(dataset, idx) {
  modalData  = dataset;
  modalIndex = idx;
  renderModal();
  document.getElementById('modalOverlay').classList.add('open');
}

function renderModal() {
  const d = modalData[modalIndex];
  if (!d) return;
  document.getElementById('modalLetter').textContent  = d.letter || d.digit;
  document.getElementById('modalRoman').textContent   = d.roman.toUpperCase();
  document.getElementById('modalMeaning').textContent = d.meaning || '';
  document.getElementById('modalExample').textContent = d.example || '';
  document.getElementById('modalPrev').disabled = modalIndex === 0;
  document.getElementById('modalNext').disabled = modalIndex === modalData.length - 1;
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  if (synth.speaking) synth.cancel();
}

function playModalSound() {
  const d = modalData[modalIndex];
  if (!d) return;
  const btn = document.getElementById('modalSoundBtn');
  btn.classList.add('speaking');
  speak(d.letter || d.digit, 'te-IN', 0.65);
  setTimeout(() => speakRoman(d.sound || d.roman), 1200);
  setTimeout(() => btn.classList.remove('speaking'), 2000);
}

function modalNav(dir) {
  const newIdx = modalIndex + dir;
  if (newIdx < 0 || newIdx >= modalData.length) return;
  modalIndex = newIdx;
  renderModal();
  playModalSound();
}

// ── Quiz ────────────────────────────────────────────────────
function startQuiz() {
  const allLetters = [...VOWELS, ...CONSONANTS.slice(0, 20)];
  currentQuiz = shuffle(allLetters).slice(0, 10);
  quizIndex   = 0;
  quizScore   = 0;
  quizActive  = true;

  document.getElementById('quizCard').style.display   = 'block';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizStartBtn').style.display = 'none';
  document.getElementById('quizTotal').textContent    = currentQuiz.length;
  updateQuizProgress();
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (quizIndex >= currentQuiz.length) { endQuiz(); return; }

  const correct  = currentQuiz[quizIndex];
  const pool     = shuffle([...VOWELS, ...CONSONANTS]).filter(l => l.letter !== correct.letter);
  const wrongOpts= pool.slice(0, 3);
  const options  = shuffle([correct, ...wrongOpts]);
  const isLetterQ= Math.random() > 0.4; // alternate question type

  document.getElementById('quizLetter').textContent = isLetterQ
    ? correct.letter
    : correct.roman.toUpperCase();
  document.getElementById('quizQuestion').textContent = isLetterQ
    ? 'What sound does this letter make? ఈ అక్షరం ఏమి అంటుంది?'
    : 'Which Telugu letter says this? ఈ శబ్దానికి ఏ అక్షరం?';

  const optContainer = document.getElementById('quizOptions');
  optContainer.innerHTML = '';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = isLetterQ
      ? `${opt.roman.toUpperCase()} ${opt.emoji || ''}`
      : opt.letter;
    btn.style.fontFamily = isLetterQ ? 'Baloo 2, sans-serif' : 'Noto Sans Telugu, sans-serif';
    btn.style.fontSize   = isLetterQ ? '1rem' : '1.8rem';
    btn.addEventListener('click', () => handleQuizAnswer(btn, opt, correct, isLetterQ));
    optContainer.appendChild(btn);
  });

  // Auto-play the letter sound
  setTimeout(() => speak(correct.letter, 'te-IN', 0.65), 400);
}

function handleQuizAnswer(btn, selected, correct, isLetterQ) {
  if (!quizActive) return;
  const allBtns = document.querySelectorAll('.quiz-option');
  allBtns.forEach(b => b.disabled = true);

  const isCorrect = selected.letter === correct.letter;

  if (isCorrect) {
    btn.classList.add('correct');
    quizScore++;
    addScore(5);
    showCelebration(true);
    speak(correct.letter, 'te-IN', 0.65);
  } else {
    btn.classList.add('wrong');
    // Highlight correct
    allBtns.forEach(b => {
      const txt = isLetterQ ? b.textContent.split(' ')[0] : b.textContent;
      if (isLetterQ ? txt === correct.roman.toUpperCase() : b.textContent.trim() === correct.letter) {
        b.classList.add('correct');
      }
    });
  }

  updateQuizProgress();
  setTimeout(() => {
    quizIndex++;
    renderQuizQuestion();
  }, 1400);
}

function endQuiz() {
  quizActive = false;
  document.getElementById('quizCard').style.display   = 'none';
  document.getElementById('quizResult').style.display = 'block';

  const pct = Math.round((quizScore / currentQuiz.length) * 100);
  let emoji, msg;
  if (pct >= 90) { emoji = '🏆'; msg = `అద్భుతం! Perfect Score! ${quizScore}/${currentQuiz.length}`; }
  else if (pct >= 70) { emoji = '🌟'; msg = `చాలా బాగుంది! Great job! ${quizScore}/${currentQuiz.length}`; }
  else if (pct >= 50) { emoji = '👍'; msg = `బాగుంది! Good try! ${quizScore}/${currentQuiz.length}`; }
  else { emoji = '💪'; msg = `మళ్ళీ ప్రయత్నించు! Try again! ${quizScore}/${currentQuiz.length}`; }

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultText').textContent  = msg;
  if (pct >= 70) launchConfetti();
}

function updateQuizProgress() {
  document.getElementById('quizScore').textContent = quizScore;
  const pct = quizIndex / currentQuiz.length * 100;
  document.getElementById('progressBar').style.width = pct + '%';
}

// ── Celebration ──────────────────────────────────────────────
function showCelebration(positive) {
  const phrase = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
  const el     = document.getElementById('celebration');
  document.getElementById('celebEmoji').textContent = positive ? phrase.emoji : '💪';
  document.getElementById('celebText').textContent  = positive ? `${phrase.te} ${phrase.en}` : 'మళ్ళీ ప్రయత్నించు!';
  el.style.display = 'flex';
  speak(positive ? phrase.te : 'మళ్ళీ ప్రయత్నించు', 'te-IN', 0.8);
  setTimeout(() => { el.style.display = 'none'; }, 1800);
}

// ── Confetti ─────────────────────────────────────────────────
function launchConfetti() {
  const canvas  = document.getElementById('confettiCanvas');
  const ctx     = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    vx: (Math.random() - 0.5) * 6,
    vy: 2 + Math.random() * 4,
    color: ['#FFD700','#FF6B9D','#56CCF2','#6BCB77','#A855F7','#FB923C'][Math.floor(Math.random()*6)],
    size: 6 + Math.random() * 10,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size/2);
      ctx.restore();
      p.x += p.vx; p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.vy += 0.05;
    });
    frame++;
    if (frame < 150) requestAnimationFrame(draw);
    else { ctx.clearRect(0,0,canvas.width,canvas.height); canvas.style.display='none'; }
  }
  draw();
}

// ── Trace / Write ─────────────────────────────────────────────
function buildTraceSelector() {
  const container = document.getElementById('traceSelector');
  traceLetters = [...VOWELS, ...CONSONANTS.slice(0, 25)];
  traceLetters.forEach((l, i) => {
    const btn = document.createElement('button');
    btn.className = 'trace-select-btn' + (i === 0 ? ' active' : '');
    btn.textContent = l.letter;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.trace-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      traceLetterIdx = i;
      setTraceGuide();
      clearCanvas();
    });
    container.appendChild(btn);
  });
  setTraceGuide();
  initCanvas();
}

function setTraceGuide() {
  document.getElementById('traceGuide').textContent = traceLetters[traceLetterIdx]?.letter || '';
}

function playCurrentLetter() {
  const l = traceLetters[traceLetterIdx];
  if (!l) return;
  speak(l.letter, 'te-IN', 0.65);
  setTimeout(() => speakRoman(l.sound || l.roman), 1100);
}

function clearCanvas() {
  const canvas = document.getElementById('traceCanvas');
  const ctx    = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById('traceFeedback').textContent = '';
}

function checkTrace() {
  const phrase = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
  const fb     = document.getElementById('traceFeedback');
  fb.textContent = `${phrase.emoji} ${phrase.te} ${phrase.en}`;
  fb.style.color = '#6BCB77';
  addScore(3);
  speak(phrase.te, 'te-IN', 0.8);
  launchConfetti();
  setTimeout(() => { fb.textContent = ''; }, 2500);
}

function initCanvas() {
  const canvas = document.getElementById('traceCanvas');
  const ctx    = canvas.getContext('2d');
  ctx.lineWidth   = 6;
  ctx.lineCap     = 'round';
  ctx.lineJoin    = 'round';
  ctx.strokeStyle = '#FFD700';
  ctx.shadowColor = 'rgba(255,215,0,0.6)';
  ctx.shadowBlur  = 10;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const src  = e.touches ? e.touches[0] : e;
    return [(src.clientX - rect.left) * scaleX, (src.clientY - rect.top) * scaleY];
  }

  function startDraw(e) {
    e.preventDefault();
    isDrawing = true;
    [lastX, lastY] = getPos(e);
    ctx.beginPath();
    ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD700';
    ctx.fill();
  }

  function draw(e) {
    e.preventDefault();
    if (!isDrawing) return;
    const [x, y] = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    [lastX, lastY] = [x, y];
  }

  function stopDraw(e) { e.preventDefault(); isDrawing = false; }

  canvas.addEventListener('mousedown',  startDraw);
  canvas.addEventListener('mousemove',  draw);
  canvas.addEventListener('mouseup',    stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove',  draw,       { passive: false });
  canvas.addEventListener('touchend',   stopDraw,   { passive: false });
}

// ── Mascot click ─────────────────────────────────────────────
function initMascot() {
  const mascot = document.getElementById('mascot');
  const phrases = ['నమస్తే! 🙏', 'చాలా బాగుంది! ⭐', 'నేర్చుకుందాం! 📚', 'అద్భుతం! 🌟'];
  let pi = 0;
  mascot.addEventListener('click', () => {
    speak(phrases[pi % phrases.length], 'te-IN', 0.8);
    mascot.style.transform = 'scale(1.3) rotate(15deg)';
    setTimeout(() => { mascot.style.transform = ''; }, 400);
    pi++;
  });
}

// ── Utils ────────────────────────────────────────────────────
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ── Init ─────────────────────────────────────────────────────
window.addEventListener('load', () => {
  // Load voices (some browsers need a moment)
  if (synth.getVoices().length === 0) {
    synth.addEventListener('voiceschanged', () => {}, { once: true });
  }

  initBgBubbles();
  initHeaderStars();
  buildVowelsGrid();
  buildConsonantsGrid();
  buildNumbersGrid();
  buildTraceSelector();
  initMascot();

  // Welcome speak
  setTimeout(() => speak('నమస్తే! తెలుగు నేర్చుకుందాం!', 'te-IN', 0.75), 800);
});
