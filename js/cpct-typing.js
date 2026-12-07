/**
 * Pradeep Sarkari News - Official CPCT English & Hindi Typing Portal 2026-27
 * Features:
 * 1. ZERO-LATENCY TYPING ENGINE: Shared AudioContext & requestAnimationFrame optimization
 * 2. 15 English + 15 Hindi Passages of 500+ Words with Auto-Looping
 * 3. DEDICATED HINDI TYPING TUTOR: 8 Step-by-Step Lessons for Hindi Remington Gail
 * 4. DEDICATED ENGLISH TYPING TUTOR: 4 Progressive Lessons for English Keyboard
 * 5. GUI Hand & Finger Visualizer with Active Glowing Key & Finger Indicator
 * 6. Official Printable & Downloadable Certificate
 */

// Global Shared AudioContext to eliminate any keypress audio initialization latency
let _sharedAudioCtx = null;
function getSharedAudioContext() {
  try {
    if (!_sharedAudioCtx && (window.AudioContext || window.webkitAudioContext)) {
      _sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (_sharedAudioCtx && _sharedAudioCtx.state === 'suspended') {
      _sharedAudioCtx.resume();
    }
  } catch (e) {}
  return _sharedAudioCtx;
}

const CPCT_ENGINE = {
  state: {
    candidateName: '',
    timeMinutes: 15,
    isCustomTime: false,
    language: 'english', // 'english' or 'hindi'
    selectedPassageId: 'eng_01',
    passageTitle: '',
    passageText: '',
    passageWords: [],
    currentWordIndex: 0,
    typedWords: [], // { typed: string, target: string, correct: boolean }
    timerSeconds: 900,
    totalSeconds: 900,
    timerInterval: null,
    testActive: false,
    testStarted: false,
    startTime: null,
    endTime: null,
    totalKeystrokes: 0,
    backspaceCount: 0,
    soundEnabled: true,
    fontSize: 'normal',
    remingtonEnabled: false,
    loopCount: 1,
    rafStatsPending: false,
    committedPrefix: ''
  },

  // Smart Remington Gail key mappings
  remingtonConsonants: {
    'e': 'म', 'r': 'त', 't': 'ज', 'y': 'ल', 'u': 'न', 'i': 'प', 'o': 'व', 'p': 'च', '[': 'ख्', ']': ',',
    'd': 'क', 'g': 'ह', 'j': 'र', 'l': 'स', ';': 'य', "'": 'श',
    'x': 'ग', 'c': 'ब', 'v': 'अ', 'b': 'इ', 'n': 'द', 'm': 'उ', ',': 'ए', '.': 'ण्', '/': 'ध्',
    // Shifted
    'Q': 'फ', 'W': 'ॅ', 'E': 'म्', 'R': 'त्', 'T': 'ज्', 'Y': 'ल्', 'U': 'न्', 'I': 'प्', 'O': 'व्', 'P': 'च्', '{': 'क्ष', '}': 'द्व',
    'D': 'क्', 'F': 'थ्', 'G': 'भ', 'H': 'भ्', 'J': 'श्र', 'K': 'ज्ञ', 'L': 'स्', ':': 'रू', '"': 'ष्',
    'X': 'ग्', 'C': 'ब्', 'V': 'ट', 'B': 'ठ', 'N': 'छ', 'M': 'ड', '<': 'ढ', '>': 'झ', '?': 'घ',
    '|': '।', '~': '।'
  },
  remingtonMatras: {
    'k': 'ा', 'h': 'ी', 'q': 'ु', 'w': 'ू', 's': 'े', 'S': 'ै', 'a': 'ं', 'A': 'ँ', 'z': '्र', 'Z': 'र्',
    '=': 'ृ', '\\': '्', '`': '़'
  },
  chhotiEePending: false,

  // Zero-Latency Key Sound using pre-warmed audio context
  playKeySound: function() {
    if (!this.state.soundEnabled) return;
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.025);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.025);
    } catch (e) {}
  },

  playFinishSound: function() {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.3);
      });
    } catch (e) {}
  },

  init: function() {
    const savedName = localStorage.getItem('psn_candidate_name') || '';
    const nameInput = document.getElementById('candidateNameInput');
    if (nameInput && savedName) {
      nameInput.value = savedName;
      this.state.candidateName = savedName;
    }

    this.updatePassageList();
    this.bindEvents();

    // Warm up audio context on first user click anywhere
    document.addEventListener('pointerdown', () => { getSharedAudioContext(); }, { once: true });
    document.addEventListener('keydown', () => { getSharedAudioContext(); }, { once: true });
  },

  bindEvents: function() {
    const nameInput = document.getElementById('candidateNameInput');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.state.candidateName = e.target.value.trim();
        localStorage.setItem('psn_candidate_name', this.state.candidateName);
      });
    }

    const passageSelect = document.getElementById('passageSelect');
    if (passageSelect) {
      passageSelect.addEventListener('change', (e) => {
        this.state.selectedPassageId = e.target.value;
        this.updatePassagePreview();
      });
    }

    const customTimeInput = document.getElementById('customTimeInput');
    if (customTimeInput) {
      customTimeInput.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val > 0 && val <= 120) {
          this.state.timeMinutes = val;
        }
      });
    }

    const typingInput = document.getElementById('typingInputBox');
    if (typingInput) {
      typingInput.addEventListener('keydown', (e) => this.handleTypingKeydown(e));
      typingInput.addEventListener('input', (e) => this.handleTypingInput(e));
      typingInput.addEventListener('paste', (e) => {
        e.preventDefault();
        alert('⚠️ CPCT परीक्षा नियमों के अनुसार टाइपिंग बॉक्स में पेस्ट (Paste) की अनुमति नहीं है।');
      });
    }
  },

  setLanguage: function(lang) {
    this.state.language = lang;
    const engCard = document.getElementById('langCardEnglish');
    const hinCard = document.getElementById('langCardHindi');
    const remRow = document.getElementById('remingtonToggleRow');
    const remCheckbox = document.getElementById('remingtonToggleCheckbox');
    const remNotice = document.getElementById('remingtonActiveNotice');

    if (lang === 'english') {
      if (engCard) engCard.classList.add('active');
      if (hinCard) hinCard.classList.remove('active');
      if (remRow) remRow.style.display = 'none';
      if (remCheckbox) remCheckbox.checked = false;
      if (remNotice) remNotice.style.display = 'none';
      this.state.remingtonEnabled = false;
    } else {
      if (hinCard) hinCard.classList.add('active');
      if (engCard) engCard.classList.remove('active');
      if (remRow) remRow.style.display = 'block';
      // Auto-enable Remington Gail in Hindi mode so English never leaks while typing
      this.state.remingtonEnabled = true;
      if (remCheckbox) remCheckbox.checked = true;
      if (remNotice) remNotice.style.display = 'block';
    }

    this.updatePassageList();
  },

  setTimeOption: function(mins, btnElement) {
    document.querySelectorAll('.time-pill-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const customRow = document.getElementById('customTimeWrapper');
    if (mins === 'custom') {
      this.state.isCustomTime = true;
      if (customRow) customRow.style.display = 'flex';
      const customInput = document.getElementById('customTimeInput');
      const val = parseInt(customInput.value, 10) || 10;
      this.state.timeMinutes = val;
    } else {
      this.state.isCustomTime = false;
      if (customRow) customRow.style.display = 'none';
      this.state.timeMinutes = parseInt(mins, 10);
    }
  },

  updatePassageList: function() {
    const passageSelect = document.getElementById('passageSelect');
    if (!passageSelect) return;

    const list = (this.state.language === 'english') ? CPCT_PASSAGES.english : CPCT_PASSAGES.hindi;
    passageSelect.innerHTML = '';

    list.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      const wordCount = p.text.trim().split(/\s+/).length;
      opt.textContent = `${p.title} (${wordCount} शब्द • 500+ Words)`;
      if (idx === 0) opt.selected = true;
      passageSelect.appendChild(opt);
    });

    this.state.selectedPassageId = list[0].id;
    this.updatePassagePreview();
  },

  updatePassagePreview: function() {
    const list = (this.state.language === 'english') ? CPCT_PASSAGES.english : CPCT_PASSAGES.hindi;
    const passage = list.find(p => p.id === this.state.selectedPassageId) || list[0];

    const previewTitle = document.getElementById('passagePreviewTitle');
    const previewBadge = document.getElementById('passagePreviewBadge');
    const previewExcerpt = document.getElementById('passagePreviewExcerpt');
    const previewWords = document.getElementById('passagePreviewWords');

    const words = passage.text.trim().split(/\s+/);

    if (previewTitle) previewTitle.textContent = passage.title;
    if (previewBadge) previewBadge.textContent = "500+ शब्द (Official CPCT)";
    if (previewWords) previewWords.textContent = `${words.length} शब्द`;
    if (previewExcerpt) {
      previewExcerpt.textContent = passage.text.substring(0, 180) + '...';
    }

    this.state.passageTitle = passage.title;
    this.state.passageText = passage.text;
  },

  startTest: function() {
    const nameInput = document.getElementById('candidateNameInput');
    const nameVal = nameInput ? nameInput.value.trim() : '';
    if (!nameVal) {
      alert('⚠️ कृपया टेस्ट शुरू करने से पहले अपना नाम दर्ज करें (Please enter your name)!');
      if (nameInput) nameInput.focus();
      return;
    }

    this.state.candidateName = nameVal;
    localStorage.setItem('psn_candidate_name', nameVal);

    const list = (this.state.language === 'english') ? CPCT_PASSAGES.english : CPCT_PASSAGES.hindi;
    const passage = list.find(p => p.id === this.state.selectedPassageId) || list[0];
    this.state.passageTitle = passage.title;
    this.state.passageText = passage.text.replace(/\r\n/g, ' ').replace(/\n/g, ' ').trim();
    this.state.passageWords = this.state.passageText.split(/\s+/).filter(w => w.length > 0);

    this.state.currentWordIndex = 0;
    this.state.typedWords = [];
    this.state.totalSeconds = this.state.timeMinutes * 60;
    this.state.timerSeconds = this.state.totalSeconds;
    this.state.testActive = true;
    this.state.testStarted = false;
    this.state.totalKeystrokes = 0;
    this.state.backspaceCount = 0;
    this.state.startTime = null;
    this.state.endTime = null;
    this.state.loopCount = 1;
    this.state.committedPrefix = '';
    this.chhotiEePending = false;

    document.getElementById('cpctSetupScreen').style.display = 'none';
    document.getElementById('cpctResultScreen').style.display = 'none';
    document.getElementById('cpctArenaScreen').style.display = 'block';

    document.getElementById('arenaCandidateName').textContent = this.state.candidateName;
    document.getElementById('arenaPassageTitle').textContent = this.state.passageTitle;
    document.getElementById('arenaLangBadge').textContent = 
      (this.state.language === 'english') ? '🇬🇧 English Typing' : '🇮🇳 Hindi (Mangal / Remington)';

    this.renderPassageDOM();
    this.updateLiveStats();
    this.updateTimerDisplay();

    const input = document.getElementById('typingInputBox');
    if (input) {
      input.value = '';
      input.disabled = false;
      input.placeholder = (this.state.language === 'english')
        ? 'यहाँ टाइप करना शुरू करें... (पहला अक्षर दबाते ही टाइमर शुरू होगा)'
        : 'यहाँ टाइप करना शुरू करें... (हिंदी टाइपिंग या रेमिंगटन गेल)';
      setTimeout(() => input.focus(), 150);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderPassageDOM: function() {
    const container = document.getElementById('passageWordsContainer');
    if (!container) return;
    container.innerHTML = '';

    if (this.state.loopCount > 1) {
      const loopNotice = document.createElement('div');
      loopNotice.className = 'loop-notice-pill';
      loopNotice.innerHTML = `🔄 <b>राउंड ${this.state.loopCount}:</b> गद्यांश पुनः आरंभ हुआ है - समय समाप्त होने तक टाइप करते रहें!`;
      container.appendChild(loopNotice);
    }

    this.state.passageWords.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'passage-word' + (idx === 0 ? ' current' : '');
      span.id = `pw_${idx}`;
      span.textContent = word + ' ';
      container.appendChild(span);
    });

    container.scrollTop = 0;
  },

  handleTypingKeydown: function(e) {
    if (!this.state.testActive) return;

    if (!this.state.testStarted) {
      this.startTimer();
    }

    this.state.totalKeystrokes++;
    this.playKeySound();

    const input = e.target;

    // Smart In-Browser Remington Gail Key Mapping (Zero English Leakage)
    if (this.state.language === 'hindi' && this.state.remingtonEnabled && !e.ctrlKey && !e.altKey && !e.metaKey && e.key.length === 1 && e.key !== ' ') {
      // Allow digits 0-9 and basic numeric punctuation directly
      if (/^[0-9\-()%]$/.test(e.key)) {
        return;
      }

      // Normalize CapsLock: use Shift state for a-z letters so CapsLock doesn't break Hindi mapping
      let k = e.key;
      if (/^[a-zA-Z]$/.test(k)) {
        k = e.shiftKey ? k.toUpperCase() : k.toLowerCase();
      }

      e.preventDefault();

      if (k === 'f') {
        this.chhotiEePending = true;
        return;
      }

      if (this.remingtonConsonants[k]) {
        let charToInsert = this.remingtonConsonants[k];
        if (this.chhotiEePending) {
          charToInsert = charToInsert + 'ि';
          this.chhotiEePending = false;
        }
        this.insertRemingtonText(input, charToInsert, k);
        this.handleTypingInput({ target: input });
        return;
      }

      if (this.remingtonMatras[k]) {
        const matraChar = this.remingtonMatras[k];
        this.insertRemingtonText(input, matraChar, k);
        this.handleTypingInput({ target: input });
        return;
      }

      // Any other unmapped English/symbol key is blocked in Hindi mode so English never types in between
      return;
    }

    if (e.key === 'Backspace') {
      this.chhotiEePending = false;
      const prefixLen = (this.state.committedPrefix || '').length;
      if (input.selectionStart <= prefixLen && input.selectionEnd <= prefixLen) {
        e.preventDefault();
        return;
      }
      this.state.backspaceCount++;
      return;
    }

    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const prefix = this.state.committedPrefix || '';
      const currentTyped = input.value.slice(prefix.length).trim();
      if (currentTyped.length === 0) return;

      this.commitCurrentWord(currentTyped);
      this.state.committedPrefix = prefix + currentTyped + ' ';
      input.value = this.state.committedPrefix;
      input.selectionStart = input.selectionEnd = input.value.length;
      input.scrollTop = input.scrollHeight;
      input.classList.remove('typo-warning');
    }
  },

  insertTextAtCursor: function(input, text) {
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const val = input.value;
    input.value = val.substring(0, start) + text + val.substring(end);
    input.selectionStart = input.selectionEnd = start + text.length;
  },

  // Combines Remington Gail vowels, matras (ो, ौ, ॉ, ि, ्र, र्) & half-letters into proper Unicode Devanagari
  insertRemingtonText: function(input, text, keyCode) {
    const prefixLen = (this.state.committedPrefix || '').length;
    const start = Math.max(prefixLen, input.selectionStart);
    const end = Math.max(prefixLen, input.selectionEnd);
    const val = input.value;
    const prefix = val.substring(0, prefixLen);
    const before = val.substring(prefixLen, start);
    const after = val.substring(end);

    if (before.length > 0) {
      const lastChar = before.slice(-1);

      // 1. 'k' (ा): Half-consonant + ा -> Full consonant (also handles '्ि' + ा -> 'ि'), अ + ा -> आ
      if (keyCode === 'k') {
        if (before.endsWith('्ि')) {
          input.value = prefix + before.slice(0, -2) + 'ि' + after;
          input.selectionStart = input.selectionEnd = start - 1;
          return;
        }
        if (lastChar === '्') {
          input.value = prefix + before.slice(0, -1) + after;
          input.selectionStart = input.selectionEnd = start - 1;
          return;
        }
        if (lastChar === 'अ') {
          input.value = prefix + before.slice(0, -1) + 'आ' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
      }

      // 2. Matra combinations: ा + े -> ो, ा + ै -> औ/ौ, ा + ॅ -> ॉ, आ + े -> ओ, आ + ै -> औ, ए + े -> ऐ
      if (text === 'े') {
        if (lastChar === 'ा') {
          input.value = prefix + before.slice(0, -1) + 'ो' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
        if (lastChar === 'आ') {
          input.value = prefix + before.slice(0, -1) + 'ओ' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
        if (lastChar === 'ए') {
          input.value = prefix + before.slice(0, -1) + 'ऐ' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
      }

      if (text === 'ै') {
        if (lastChar === 'ा') {
          input.value = prefix + before.slice(0, -1) + 'ौ' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
        if (lastChar === 'आ') {
          input.value = prefix + before.slice(0, -1) + 'औ' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
      }

      if (text === 'ॅ' && lastChar === 'ा') {
        input.value = prefix + before.slice(0, -1) + 'ॉ' + after;
        input.selectionStart = input.selectionEnd = start;
        return;
      }

      // 3. उ + ू -> ऊ
      if (text === 'ू' && lastChar === 'उ') {
        input.value = prefix + before.slice(0, -1) + 'ऊ' + after;
        input.selectionStart = input.selectionEnd = start;
        return;
      }

      // 4. 'z' (्र पदेन): insert before 'ि' if word ends with 'ि' (e.g. त्रि), or avoid double halant
      if (keyCode === 'z') {
        if (lastChar === 'ि') {
          input.value = prefix + before.slice(0, -1) + '्रि' + after;
          input.selectionStart = input.selectionEnd = start + 2;
          return;
        }
        if (lastChar === '्') {
          input.value = prefix + before + 'र' + after;
          input.selectionStart = input.selectionEnd = start + 1;
          return;
        }
      }

      // 5. 'Z' (र् रेफ): place 'र्' BEFORE the last consonant (and its trailing matras), e.g. कर्म, धर्म, वर्ष, सूर्य
      if (keyCode === 'Z') {
        if (lastChar === 'इ') {
          input.value = prefix + before.slice(0, -1) + 'ई' + after;
          input.selectionStart = input.selectionEnd = start;
          return;
        }
        let idx = before.length;
        // Skip trailing vowel matras / signs (ा-ौ, ं, ँ, ़, ॅ)
        while (idx > 0 && /[\u093E-\u094C\u0901-\u0903\u093C\u0945\u0949]/.test(before[idx - 1])) {
          idx--;
        }
        // Step back over the consonant
        if (idx > 0 && /[\u0915-\u0939\u0958-\u095F]/.test(before[idx - 1])) {
          idx--;
          // If preceded by halant + consonant (conjunct), step back to start of conjunct? Keep before last base consonant
          const updated = prefix + before.slice(0, idx) + 'र्' + before.slice(idx) + after;
          input.value = updated;
          input.selectionStart = input.selectionEnd = start + 2;
          return;
        }
      }
    }

    this.insertTextAtCursor(input, text);
  },

  handleTypingInput: function(e) {
    if (!this.state.testActive) return;
    if (!this.state.testStarted) {
      this.startTimer();
    }

    const input = e.target;
    const prefix = this.state.committedPrefix || '';
    if (input.value.length < prefix.length) {
      input.value = prefix;
    }

    const rawSegment = input.value.slice(prefix.length);
    // Mobile / IME keyboards often insert space via `input` instead of `keydown`
    if (/[ \n\r]$/.test(rawSegment)) {
      const committedWord = rawSegment.trim();
      if (committedWord.length > 0) {
        this.commitCurrentWord(committedWord);
        this.state.committedPrefix = prefix + committedWord + ' ';
      }
      input.value = this.state.committedPrefix;
      input.selectionStart = input.selectionEnd = input.value.length;
      input.scrollTop = input.scrollHeight;
      input.classList.remove('typo-warning');
      return;
    }

    const currentTyped = rawSegment.normalize('NFC');
    const targetWord = (this.state.passageWords[this.state.currentWordIndex] || '').normalize('NFC');

    const cleanTarget = targetWord.replace(/[.,:;।?!]/g, '');
    const cleanTyped = currentTyped.replace(/[.,:;।?!]/g, '');

    const currentSpan = document.getElementById(`pw_${this.state.currentWordIndex}`);
    if (currentSpan) {
      // In Hindi typing, half-letters/matras/reph shouldn't flash red mid-word before completion
      const isTypo = (this.state.language === 'english')
        ? (cleanTyped && !cleanTarget.startsWith(cleanTyped) && !targetWord.startsWith(currentTyped))
        : (cleanTyped.length > cleanTarget.length + 3);
      if (isTypo) {
        input.classList.add('typo-warning');
        currentSpan.classList.add('has-typo');
      } else {
        input.classList.remove('typo-warning');
        currentSpan.classList.remove('has-typo');
      }
    }

    // Debounce stats calculation with requestAnimationFrame for 0ms typing lag
    if (!this.state.rafStatsPending) {
      this.state.rafStatsPending = true;
      requestAnimationFrame(() => {
        this.updateLiveStats();
        this.state.rafStatsPending = false;
      });
    }
  },

  commitCurrentWord: function(typedWord) {
    const targetWord = this.state.passageWords[this.state.currentWordIndex];
    if (!targetWord) return;

    const normTyped = typedWord.normalize('NFC');
    const normTarget = targetWord.normalize('NFC');

    const cleanT = normTarget.replace(/[.,:;।?!'"]/g, '');
    const cleanU = normTyped.replace(/[.,:;।?!'"]/g, '');
    const isCorrect = (normTyped === normTarget || cleanU === cleanT);

    this.state.typedWords.push({
      typed: normTyped,
      target: normTarget,
      correct: isCorrect
    });

    const curSpan = document.getElementById(`pw_${this.state.currentWordIndex}`);
    if (curSpan) {
      curSpan.className = 'passage-word ' + (isCorrect ? 'correct' : 'wrong');
    }

    this.state.currentWordIndex++;

    if (this.state.currentWordIndex >= this.state.passageWords.length) {
      this.state.loopCount++;
      this.state.currentWordIndex = 0;
      this.renderPassageDOM();
      const firstSpan = document.getElementById('pw_0');
      if (firstSpan) {
        firstSpan.className = 'passage-word current';
        this.scrollActiveWordIntoView(firstSpan);
      }
      this.updateLiveStats();
      return;
    }

    const nextSpan = document.getElementById(`pw_${this.state.currentWordIndex}`);
    if (nextSpan) {
      nextSpan.className = 'passage-word current';
      this.scrollActiveWordIntoView(nextSpan);
    }

    this.updateLiveStats();
  },

  scrollActiveWordIntoView: function(element) {
    const container = document.getElementById('passageWordsContainer');
    if (!container || !element) return;

    const elTop = element.offsetTop;
    const elHeight = element.offsetHeight || 32;
    const viewTop = container.scrollTop;
    const viewHeight = container.clientHeight;

    // Auto-scroll smoothly when moving to a new line near the bottom or above the viewport
    if (elTop + elHeight > viewTop + viewHeight - 50 || elTop < viewTop + 12) {
      container.scrollTo({
        top: Math.max(0, elTop - 42),
        behavior: 'smooth'
      });
    }
  },

  startTimer: function() {
    this.state.testStarted = true;
    this.state.startTime = new Date();

    clearInterval(this.state.timerInterval);
    this.state.timerInterval = setInterval(() => {
      this.state.timerSeconds--;
      this.updateTimerDisplay();

      if (this.state.timerSeconds <= 0) {
        this.finishTest('time_up');
      }
    }, 1000);
  },

  updateTimerDisplay: function() {
    const mins = Math.floor(this.state.timerSeconds / 60);
    const secs = this.state.timerSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const timerElem = document.getElementById('arenaTimerDisplay');
    if (timerElem) {
      timerElem.textContent = formatted;
      if (this.state.timerSeconds <= 60) {
        timerElem.classList.add('urgent');
      } else {
        timerElem.classList.remove('urgent');
      }
    }
  },

  updateLiveStats: function() {
    const stats = this.calculateMetrics();

    const grossElem = document.getElementById('liveGrossWpm');
    const netElem = document.getElementById('liveNetWpm');
    const accElem = document.getElementById('liveAccuracy');
    const wordsElem = document.getElementById('liveWordsCount');
    const errorsElem = document.getElementById('liveErrorsCount');

    if (grossElem) grossElem.textContent = stats.grossWpm;
    if (netElem) netElem.textContent = stats.netWpm;
    if (accElem) accElem.textContent = `${stats.accuracy}%`;
    if (wordsElem) wordsElem.textContent = stats.totalWordsTyped;
    if (errorsElem) errorsElem.textContent = stats.errorCount;
  },

  calculateMetrics: function() {
    const elapsedSeconds = this.state.testStarted 
      ? Math.max(1, this.state.totalSeconds - this.state.timerSeconds) 
      : 1;
    const elapsedMinutes = elapsedSeconds / 60;

    let correctWords = 0;
    let wrongWords = 0;
    let totalCharsTyped = 0;

    this.state.typedWords.forEach(item => {
      totalCharsTyped += item.typed.length + 1;
      if (item.correct) correctWords++;
      else wrongWords++;
    });

    const currentInput = document.getElementById('typingInputBox');
    if (currentInput) {
      const activeSegment = currentInput.value.slice((this.state.committedPrefix || '').length).trim();
      if (activeSegment.length > 0) {
        totalCharsTyped += activeSegment.length;
      }
    }

    const grossWords = totalCharsTyped / 5;
    const grossWpm = Math.round(grossWords / elapsedMinutes);
    const netWords = Math.max(0, grossWords - wrongWords);
    const netWpm = Math.max(0, Math.round(netWords / elapsedMinutes));

    let accuracy = 100;
    const totalWordsEvaluated = correctWords + wrongWords;
    if (totalWordsEvaluated > 0) {
      accuracy = Math.round((correctWords / totalWordsEvaluated) * 100);
    }

    return {
      grossWpm: isNaN(grossWpm) ? 0 : grossWpm,
      netWpm: isNaN(netWpm) ? 0 : netWpm,
      accuracy: Math.min(100, Math.max(0, accuracy)),
      totalWordsTyped: totalWordsEvaluated,
      correctWords: correctWords,
      errorCount: wrongWords,
      totalKeystrokes: this.state.totalKeystrokes,
      backspaces: this.state.backspaceCount,
      elapsedSeconds: elapsedSeconds
    };
  },

  finishTest: function(reason) {
    clearInterval(this.state.timerInterval);
    this.state.testActive = false;
    this.state.endTime = new Date();

    const input = document.getElementById('typingInputBox');
    if (input) input.disabled = true;

    this.playFinishSound();
    const metrics = this.calculateMetrics();

    const isEnglish = (this.state.language === 'english');
    const reqSpeed = isEnglish ? 30 : 20;
    const isPassed = (metrics.netWpm >= reqSpeed && metrics.accuracy >= 80);

    const dateCode = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const randomHex = Math.floor(100000 + Math.random() * 900000);
    const certId = `PSN-CPCT-${dateCode}-${randomHex}`;

    this.renderCertificate(metrics, isPassed, certId);

    document.getElementById('cpctArenaScreen').style.display = 'none';
    document.getElementById('cpctResultScreen').style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderCertificate: function(metrics, isPassed, certId) {
    const today = new Date();
    const dateFormatted = today.toLocaleDateString('hi-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }) + ` (${today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;

    const langTitle = (this.state.language === 'english')
      ? 'English Typing Proficiency (अंग्रेजी टाइपिंग)'
      : 'Hindi Mangal Remington Gail Typing (हिंदी टाइपिंग)';

    const durationText = `${Math.ceil(metrics.elapsedSeconds / 60)} मिनट (${metrics.elapsedSeconds} सेकंड)`;

    document.getElementById('certCandidateName').textContent = this.state.candidateName;
    document.getElementById('certCertId').textContent = certId;
    document.getElementById('certDate').textContent = dateFormatted;
    document.getElementById('certLanguage').textContent = langTitle;
    document.getElementById('certDuration').textContent = durationText;

    document.getElementById('certNetWpm').textContent = metrics.netWpm;
    document.getElementById('certGrossWpm').textContent = metrics.grossWpm;
    document.getElementById('certAccuracy').textContent = `${metrics.accuracy}%`;
    document.getElementById('certTotalWords').textContent = metrics.totalWordsTyped;
    document.getElementById('certErrors').textContent = metrics.errorCount;
    document.getElementById('certKeystrokes').textContent = metrics.totalKeystrokes;

    const statusBox = document.getElementById('certStatusBox');
    if (statusBox) {
      if (isPassed) {
        statusBox.className = 'cert-status-badge qualified';
        statusBox.innerHTML = `
          <div class="status-icon">🏆</div>
          <div>
            <div class="status-title">QUALIFIED / परीक्षा में उत्तीर्ण!</div>
            <div class="status-sub">CPCT मानक गति एवं सटीकता सफलतापूर्वक पूर्ण की (${this.state.language === 'english' ? '30+' : '20+'} WPM Passed)</div>
          </div>
        `;
      } else {
        statusBox.className = 'cert-status-badge participated';
        statusBox.innerHTML = `
          <div class="status-icon">📜</div>
          <div>
            <div class="status-title">PARTICIPATION & PROFICIENCY RECORD</div>
            <div class="status-sub">निरंतर अभ्यास जारी रखें! CPCT पास करने हेतु लक्ष्य: ${this.state.language === 'english' ? '30' : '20'} WPM एवं 85%+ सटीकता।</div>
          </div>
        `;
      }
    }

    const shareText = `🎯 मैंने Pradeep Sarkari News पर ऑल इंडिया CPCT टाइपिंग टेस्ट दिया!%0A👤 नाम: ${this.state.candidateName}%0A⚡ नेट स्पीड: ${metrics.netWpm} WPM%0A🎯 एक्यूरेसी: ${metrics.accuracy}%%%0A🏆 परिणाम: ${isPassed ? 'QUALIFIED (सफल)' : 'PARTICIPATED'}%0A👉 100% फ्री में टेस्ट दें: ${window.location.origin}/cpct-typing`;
    const shareBtn = document.getElementById('certShareWhatsappBtn');
    if (shareBtn) {
      shareBtn.href = `https://api.whatsapp.com/send?text=${shareText}`;
    }
  },

  printCertificate: function() { window.print(); },

  restartTest: function() {
    if (confirm('क्या आप इस टेस्ट को दोबारा शुरू करना चाहते हैं?')) {
      this.startTest();
    }
  },

  backToSetup: function() {
    clearInterval(this.state.timerInterval);
    this.state.testActive = false;
    document.getElementById('cpctArenaScreen').style.display = 'none';
    document.getElementById('cpctResultScreen').style.display = 'none';
    document.getElementById('cpctSetupScreen').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  changeFontSize: function(size) {
    const container = document.getElementById('passageWordsContainer');
    if (!container) return;
    container.classList.remove('font-small', 'font-normal', 'font-large');
    container.classList.add(`font-${size}`);
    this.state.fontSize = size;
  },

  toggleSound: function() {
    this.state.soundEnabled = !this.state.soundEnabled;
    const btn = document.getElementById('soundToggleBtn');
    if (btn) {
      btn.innerHTML = this.state.soundEnabled 
        ? '<i class="fas fa-volume-up"></i> Sound On' 
        : '<i class="fas fa-volume-mute"></i> Sound Off';
    }
  },

  toggleRemington: function(checkbox) {
    this.state.remingtonEnabled = checkbox.checked;
    const note = document.getElementById('remingtonActiveNotice');
    if (note) {
      note.style.display = this.state.remingtonEnabled ? 'block' : 'none';
    }
  }
};

/* =========================================================================
   DEDICATED HINDI & ENGLISH TYPING TUTOR ENGINE (0 से टाइपिंग सीखें)
   ========================================================================= */
const GUI_TUTOR = {
  // Mode: 'hindi' or 'english'
  activeMode: 'hindi',

  // 8 Comprehensive Hindi Remington Gail Lessons
  hindiLessons: [
    {
      id: "H1",
      title: "लेसन 1: होम रो बुनियादी अक्षर (Home Row - क, स, य, र, ह, श)",
      desc: "उंगलियों की स्थिति: बायां हाथ ASDFG (ं े क ि ह) और दायां हाथ HJKL;' (ी र ा स य श)। बुनियादी कुंजियों का अभ्यास करें।",
      text: "क स य र ह श कसर समय करम सरम सरकस कमल कलम सबब यम रस कस मय हर शहर"
    },
    {
      id: "H2",
      title: "लेसन 2: आकार की मात्रा (ा - K कुंजी)",
      desc: "दाएं हाथ की मध्यमा (Right Middle Finger) से 'ा' (K key) दबाएं। आकार की मात्रा से शब्द बनाएं।",
      text: "काम राम शाम साया काया हाथ राजा नाम सारा मारा सारांश साया माया मामा चाचा"
    },
    {
      id: "H3",
      title: "लेसन 3: इकार व ईकार की मात्राएं (ि - F कुंजी व ी - H कुंजी)",
      desc: "बाएं हाथ की तर्जनी से 'ि' (F) तथा दाएं हाथ की तर्जनी से 'ी' (H) दबाएं।",
      text: "कवि रवि सही सीमा रीमा हीरा नदी परी कमी सभी कभी सीधा मीठा पानी नारी"
    },
    {
      id: "H4",
      title: "लेसन 4: अपर रो कुंजियाँ (Top Row - ु ू म त ज ल न प व च)",
      desc: "ऊपर की पंक्ति (QWERTYUIOP): उकार (ु - Q), ऊकार (ू - W), म (E), त (R), ज (T), ल (Y), न (U), प (I), व (O), च (P)।",
      text: "मन तन जन पल वन तुम चुन जून पूजा जल तनु मनु कुल पुल पवन वचन नमन"
    },
    {
      id: "H5",
      title: "लेसन 5: बॉटम रो कुंजियाँ (Bottom Row - ्र ग ब अ इ द उ ए)",
      desc: "निचली पंक्ति (ZXCVBNM): ग (X), ब (C), अ (V), इ (B), द (N), उ (M), ए (,)।",
      text: "गगन बचपन अगर इधर उधर एक दिन अमर बात अब इस उस दिन रात गपशप"
    },
    {
      id: "H6",
      title: "लेसन 6: आधा अक्षर एवं हलंत (् - D कुंजी / Shift)",
      desc: "हिंदी में आधा अक्षर बनाने हेतु हलंत (्) का उपयोग करें: क्, त्, म्, स्, न्, प्य।",
      text: "क्या प्यारा पत्ता बच्चा सच्चा स्थान न्याय ध्यान त्याग प्यार मुख्य राज्य"
    },
    {
      id: "H7",
      title: "लेसन 7: संयुक्त अक्षर एवं रेफ (र् - Shift+Z व ्र - Z)",
      desc: "रेफ (ऊपर र्) एवं पदेन (नीचे ्र) का अभ्यास: धर्म, कर्म, वर्ष, प्रकाश, भ्रम।",
      text: "धर्म कर्म वर्ष गर्व प्रकाश भ्रम तीव्र क्रम प्रथम सर्वत्र कार्य मार्ग गर्व"
    },
    {
      id: "H8",
      title: "लेसन 8: सम्पूर्ण परीक्षा स्तरीय वाक्य (Full Sentences)",
      desc: "सीपीसीटी एवं हाईकोर्ट परीक्षा में आने वाले मानक हिंदी वाक्यों का लाइव अभ्यास।",
      text: "सत्यमेव जयते। भारत हमारा महान देश है। कर्म ही पूजा है। परिश्रम से सफलता मिलती है। विद्या ददाति विनयं। समय अमूल्य धन है।"
    }
  ],

  // 4 English Lessons
  englishLessons: [
    {
      id: "E1",
      title: "Lesson 1: Home Row Basics (ASDF JKL;)",
      desc: "Keep your 8 fingers on the Home Row keys at all times. Practice smooth rhythmic typing.",
      text: "asdf jkl; asdf jkl; aadd ssff jj;; kkll fads jalk flak glad half flask fall salsa"
    },
    {
      id: "E2",
      title: "Lesson 2: Home Row + Central Keys G and H",
      desc: "Reach Left Index to G and Right Index to H, then immediately return to Home Row.",
      text: "fg hj gh hg fad gad had lag hag jag flash flag glass shall slash gas dash half"
    },
    {
      id: "E3",
      title: "Lesson 3: Top & Bottom Row (QWERTY & ZXCVB)",
      desc: "Practice reaching up to QWERTYUIOP and down to ZXCVBNM.",
      text: "quick water power report writer people train road calm zoom next exam bank view man"
    },
    {
      id: "E4",
      title: "Lesson 4: Full English Sentences Practice",
      desc: "Typing complete English sentences with spaces and capitalization.",
      text: "the quick brown fox jumps over the lazy dog. practice makes typing fast and accurate every day."
    }
  ],

  keyToFingerMap: {
    '`': 'L-Pinky', '1': 'L-Pinky', 'q': 'L-Pinky', 'a': 'L-Pinky', 'z': 'L-Pinky',
    '~': 'L-Pinky', '!': 'L-Pinky', 'Q': 'L-Pinky', 'A': 'L-Pinky', 'Z': 'L-Pinky',
    '2': 'L-Ring', 'w': 'L-Ring', 's': 'L-Ring', 'x': 'L-Ring',
    '@': 'L-Ring', 'W': 'L-Ring', 'S': 'L-Ring', 'X': 'L-Ring',
    '3': 'L-Middle', 'e': 'L-Middle', 'd': 'L-Middle', 'c': 'L-Middle',
    '#': 'L-Middle', 'E': 'L-Middle', 'D': 'L-Middle', 'C': 'L-Middle',
    '4': 'L-Index', '5': 'L-Index', 'r': 'L-Index', 't': 'L-Index', 'f': 'L-Index', 'g': 'L-Index', 'v': 'L-Index', 'b': 'L-Index',
    '$': 'L-Index', '%': 'L-Index', 'R': 'L-Index', 'T': 'L-Index', 'F': 'L-Index', 'G': 'L-Index', 'V': 'L-Index', 'B': 'L-Index',
    ' ': 'R-Thumb',
    '6': 'R-Index', '7': 'R-Index', 'y': 'R-Index', 'u': 'R-Index', 'h': 'R-Index', 'j': 'R-Index', 'n': 'R-Index', 'm': 'R-Index',
    '^': 'R-Index', '&': 'R-Index', 'Y': 'R-Index', 'U': 'R-Index', 'H': 'R-Index', 'J': 'R-Index', 'N': 'R-Index', 'M': 'R-Index',
    '8': 'R-Middle', 'i': 'R-Middle', 'k': 'R-Middle', ',': 'R-Middle',
    '*': 'R-Middle', 'I': 'R-Middle', 'K': 'R-Middle', '<': 'R-Middle',
    '9': 'R-Ring', 'o': 'R-Ring', 'l': 'R-Ring', '.': 'R-Ring',
    '(': 'R-Ring', 'O': 'R-Ring', 'L': 'R-Ring', '>': 'R-Ring',
    '0': 'R-Pinky', '-': 'R-Pinky', '=': 'R-Pinky', 'p': 'R-Pinky', '[': 'R-Pinky', ']': 'R-Pinky', '\\': 'R-Pinky',
    ';': 'R-Pinky', "'": 'R-Pinky', '/': 'R-Pinky',
    ')': 'R-Pinky', '_': 'R-Pinky', '+': 'R-Pinky', 'P': 'R-Pinky', '{': 'R-Pinky', '}': 'R-Pinky', '|': 'R-Pinky',
    ':': 'R-Pinky', '"': 'R-Pinky', '?': 'R-Pinky'
  },

  fingerNamesHindi: {
    'L-Pinky': 'बाएं हाथ की कनिष्ठिका (Left Pinky)',
    'L-Ring': 'बाएं हाथ की अनामिका (Left Ring)',
    'L-Middle': 'बाएं हाथ की मध्यमा (Left Middle)',
    'L-Index': 'बाएं हाथ की तर्जनी (Left Index)',
    'L-Thumb': 'बाएं हाथ का अंगूठा (Left Thumb)',
    'R-Thumb': 'दाएं हाथ का अंगूठा (Right Thumb - Spacebar)',
    'R-Index': 'दाएं हाथ की तर्जनी (Right Index)',
    'R-Middle': 'दाएं हाथ की मध्यमा (Right Middle)',
    'R-Ring': 'दाएं हाथ की अनामिका (Right Ring)',
    'R-Pinky': 'दाएं हाथ की कनिष्ठिका (Right Pinky)'
  },

  currentLessonIndex: 0,
  currentStream: '',
  charIndex: 0,
  correctChars: 0,
  errorChars: 0,
  tutorActive: false,

  initTutor: function(mode = 'hindi') {
    this.activeMode = mode;
    this.populateLessonSelect();
    this.loadLesson(0);
    this.bindTutorInput();
  },

  setTutorMode: function(mode) {
    this.activeMode = mode;
    const btnHin = document.getElementById('tutorSwitchHinBtn');
    const btnEng = document.getElementById('tutorSwitchEngBtn');
    const tabHin = document.getElementById('tabBtnTutorHindi');
    const tabEng = document.getElementById('tabBtnTutorEnglish');
    if (mode === 'hindi') {
      if (btnHin) btnHin.classList.add('active');
      if (btnEng) btnEng.classList.remove('active');
      if (tabHin) tabHin.classList.add('active');
      if (tabEng) tabEng.classList.remove('active');
    } else {
      if (btnEng) btnEng.classList.add('active');
      if (btnHin) btnHin.classList.remove('active');
      if (tabEng) tabEng.classList.add('active');
      if (tabHin) tabHin.classList.remove('active');
    }
    this.populateLessonSelect();
    this.loadLesson(0);
  },

  populateLessonSelect: function() {
    const sel = document.getElementById('tutorLessonSelect');
    if (!sel) return;
    sel.innerHTML = '';
    const lessons = (this.activeMode === 'hindi') ? this.hindiLessons : this.englishLessons;

    lessons.forEach((l, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = l.title;
      sel.appendChild(opt);
    });

    sel.onchange = (e) => {
      this.loadLesson(parseInt(e.target.value, 10));
    };
  },

  loadLesson: function(index) {
    this.currentLessonIndex = index;
    const lessons = (this.activeMode === 'hindi') ? this.hindiLessons : this.englishLessons;
    const lesson = lessons[index] || lessons[0];

    this.currentStream = lesson.text;
    this.charIndex = 0;
    this.correctChars = 0;
    this.errorChars = 0;
    this.tutorActive = true;

    const descElem = document.getElementById('tutorLessonDesc');
    if (descElem) descElem.textContent = lesson.desc;

    this.renderStreamDOM();
    this.updateActiveKeyAndFinger();

    const inp = document.getElementById('tutorLiveInput');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
  },

  renderStreamDOM: function() {
    const streamBox = document.getElementById('tutorStreamContainer');
    if (!streamBox) return;
    streamBox.innerHTML = '';

    for (let i = 0; i < this.currentStream.length; i++) {
      const ch = this.currentStream[i];
      const span = document.createElement('span');
      span.id = `tc_${i}`;
      span.className = 'tutor-char' + (i === 0 ? ' current' : '');
      span.textContent = (ch === ' ') ? '␣' : ch;
      streamBox.appendChild(span);
    }
  },

  updateActiveKeyAndFinger: function() {
    if (this.charIndex >= this.currentStream.length) {
      this.finishLesson();
      return;
    }

    const targetChar = this.currentStream[this.charIndex];
    let fingerId = 'R-Thumb';
    let keyToHighlight = null;

    if (targetChar === ' ') {
      fingerId = 'R-Thumb';
      keyToHighlight = 'space';
    } else if (this.activeMode === 'hindi') {
      // Find Remington key for Hindi Devanagari character
      for (const [k, v] of Object.entries(CPCT_ENGINE.remingtonConsonants)) {
        if (v === targetChar) { keyToHighlight = k.toLowerCase(); break; }
      }
      if (!keyToHighlight) {
        for (const [k, v] of Object.entries(CPCT_ENGINE.remingtonMatras)) {
          if (v === targetChar) { keyToHighlight = k.toLowerCase(); break; }
        }
      }
      if (keyToHighlight) {
        fingerId = this.keyToFingerMap[keyToHighlight] || 'R-Thumb';
      }
    } else {
      fingerId = this.keyToFingerMap[targetChar] || this.keyToFingerMap[targetChar.toLowerCase()] || 'R-Thumb';
      keyToHighlight = targetChar.toLowerCase();
    }

    const fingerName = this.fingerNamesHindi[fingerId] || 'उंगली';

    // Update Callout
    const callout = document.getElementById('tutorFingerCallout');
    if (callout) {
      const displayKey = (targetChar === ' ') ? 'Space Bar ␣' : targetChar;
      const keyHint = keyToHighlight && keyToHighlight !== 'space' ? `(कुंजी '${keyToHighlight.toUpperCase()}')` : '';
      callout.innerHTML = `
        <span class="callout-key">${displayKey}</span>
        <span>दबाने के लिए 👉 <b>${fingerName}</b> ${keyHint} का उपयोग करें</span>
      `;
    }

    // Highlight Key on Visual Keyboard
    document.querySelectorAll('.vkey').forEach(k => k.classList.remove('active-target'));
    if (keyToHighlight) {
      const keyElem = document.getElementById(keyToHighlight === 'space' ? 'vkey_space' : `vkey_${keyToHighlight}`);
      if (keyElem) keyElem.classList.add('active-target');
    }

    // Highlight Hand & Finger Graphic
    document.querySelectorAll('.hand-finger').forEach(f => f.classList.remove('active-finger'));
    const fingerElem = document.getElementById(`finger_${fingerId}`);
    if (fingerElem) fingerElem.classList.add('active-finger');

    // Auto-scroll stream box
    const curSpan = document.getElementById(`tc_${this.charIndex}`);
    if (curSpan) {
      const box = document.getElementById('tutorStreamContainer');
      if (box) {
        const leftPos = curSpan.offsetLeft - (box.clientWidth / 2) + 20;
        box.scrollTo({ left: Math.max(0, leftPos), behavior: 'smooth' });
      }
    }
  },

  bindTutorInput: function() {
    const inp = document.getElementById('tutorLiveInput');
    if (!inp) return;

    inp.onkeydown = (e) => {
      if (!this.tutorActive) return;
      if (e.key === 'Tab') return;

      e.preventDefault();
      CPCT_ENGINE.playKeySound();

      const targetChar = this.currentStream[this.charIndex];
      let typedKey = e.key;

      // In Hindi mode, if typed English key maps to target Devanagari
      if (this.activeMode === 'hindi' && targetChar !== ' ') {
        let logicalKey = typedKey;
        if (/^[a-zA-Z]$/.test(logicalKey)) {
          logicalKey = e.shiftKey ? logicalKey.toUpperCase() : logicalKey.toLowerCase();
        }
        if (logicalKey === 'f' && targetChar === 'ि') {
          typedKey = 'ि';
        } else {
          const mappedConsonant = CPCT_ENGINE.remingtonConsonants[logicalKey];
          const mappedMatra = CPCT_ENGINE.remingtonMatras[logicalKey];
          if (mappedConsonant) typedKey = mappedConsonant;
          else if (mappedMatra) typedKey = mappedMatra;
        }
      }

      const isMatch = (typedKey === targetChar) || 
                      (targetChar === ' ' && (e.key === ' ' || e.code === 'Space'));

      const curSpan = document.getElementById(`tc_${this.charIndex}`);

      if (isMatch) {
        this.correctChars++;
        if (curSpan) curSpan.className = 'tutor-char correct';
        this.charIndex++;

        if (this.charIndex < this.currentStream.length) {
          const nextSpan = document.getElementById(`tc_${this.charIndex}`);
          if (nextSpan) nextSpan.className = 'tutor-char current';
        }
        this.updateActiveKeyAndFinger();
      } else {
        this.errorChars++;
        if (curSpan) curSpan.classList.add('wrong');
        inp.classList.add('tutor-error');
        setTimeout(() => inp.classList.remove('tutor-error'), 180);
      }

      this.updateTutorScore();
    };
  },

  updateTutorScore: function() {
    const total = this.correctChars + this.errorChars;
    const acc = total > 0 ? Math.round((this.correctChars / total) * 100) : 100;

    const accElem = document.getElementById('tutorScoreAccuracy');
    const countElem = document.getElementById('tutorScoreProgress');
    if (accElem) accElem.textContent = `${acc}%`;
    if (countElem) countElem.textContent = `${this.charIndex} / ${this.currentStream.length}`;
  },

  finishLesson: function() {
    this.tutorActive = false;
    CPCT_ENGINE.playFinishSound();
    const callout = document.getElementById('tutorFingerCallout');
    if (callout) {
      callout.innerHTML = `
        <span style="color:#10b981; font-weight:900; font-size:1.15rem;">
          🎉 बहुत बढ़िया! आपने यह लेसन 100% पूर्ण कर लिया! अगला लेसन चुनें या पुनः अभ्यास करें।
        </span>
      `;
    }
  }
};

// Global Tab Switcher
function switchCpctTab(tabName) {
  const testTabBtn = document.getElementById('tabBtnTest');
  const tabHin = document.getElementById('tabBtnTutorHindi');
  const tabEng = document.getElementById('tabBtnTutorEnglish');
  const testView = document.getElementById('cpctTestPortalView');
  const tutorView = document.getElementById('cpctTutorPortalView');

  if (tabName === 'test') {
    if (testTabBtn) testTabBtn.classList.add('active');
    if (tabHin) tabHin.classList.remove('active');
    if (tabEng) tabEng.classList.remove('active');
    if (testView) testView.style.display = 'block';
    if (tutorView) tutorView.style.display = 'none';
  } else if (tabName === 'tutor_eng') {
    if (testTabBtn) testTabBtn.classList.remove('active');
    if (tabHin) tabHin.classList.remove('active');
    if (tabEng) tabEng.classList.add('active');
    if (testView) testView.style.display = 'none';
    if (tutorView) tutorView.style.display = 'block';
    GUI_TUTOR.initTutor('english');
    GUI_TUTOR.setTutorMode('english');
  } else {
    // 'tutor' or 'tutor_hin'
    if (testTabBtn) testTabBtn.classList.remove('active');
    if (tabHin) tabHin.classList.add('active');
    if (tabEng) tabEng.classList.remove('active');
    if (testView) testView.style.display = 'none';
    if (tutorView) tutorView.style.display = 'block';
    GUI_TUTOR.initTutor('hindi');
    GUI_TUTOR.setTutorMode('hindi');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof CPCT_PASSAGES !== 'undefined') {
    CPCT_ENGINE.init();
  }
});
