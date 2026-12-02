// Hebrew Letters Game - Main Game Logic

const HEBREW_ALPHABET = ['א','ב','ג','ד','ה','ו','ז','ח','ט','י','כ','ל','מ','נ','ס','ע','פ','צ','ק','ר','ש','ת','ך','ם','ן','ף','ץ'];

const CONFUSABLE_MAP = {
    'ח': ['כ','ה','ך'], 'כ': ['ח','ה','ב','ך','ק'], 'ה': ['ח','כ','א','ע'],
    'ך': ['כ','ח','ה','ב'], 'ט': ['ת'], 'ת': ['ט'],
    'ד': ['ר'], 'ר': ['ד'], 'ו': ['ז','ן','ב'], 'ז': ['ו'],
    'ב': ['כ','ך','ו'], 'מ': ['ם'], 'ם': ['מ'],
    'נ': ['ן'], 'ן': ['נ','ו'], 'פ': ['ף'], 'ף': ['פ'],
    'צ': ['ץ'], 'ץ': ['צ'],
    'ק': ['כ'], 'ס': ['ש'], 'ש': ['ס'],
    'א': ['ע','ה'], 'ע': ['א','ה']
};

let gameState = {
    allWords: [], sessionWords: [],
    currentWordIndex: 0, currentLetterIndex: 0,
    correctLetters: [], disabledLetters: [],
    skippedWordIds: new Set(),
    buttonsCount: 4,
    buttonsRows: 1,
    hintEnabled: true,
    hintAfterErrors: 2,
    currentLetterErrors: 0,  // errors on the current letter (resets per letter)
    currentWordErrors: 0,    // errors on the current word (resets per word)
    wordStats: [],           // { word, category, categoryIcon, errors, wasSkipped }
    letterAnimationEnabled: true,
    playerName: '',
    gameMode: 'letters',     // 'letters' | 'reading' | 'mixed'
    currentWordMode: 'letters', // resolved mode for the current word
    // Session tracking (saved to history for the statistics screen)
    session: null,           // { id, startedAt, playerName, gameMode, settings }
    wordTrack: {},           // wordId → accumulated { timeMs, errors, hintShown, wrongPicks, letterErrors, attempts }
    wordShownAt: 0,          // timestamp when the current word was displayed
    // Language: 'he' (Hebrew) or 'en' (English words on the same pictures)
    language: 'he',
    enDialect: 'us',
    enSpeech: true,
    heSpeech: true,          // Hebrew read-aloud: on unless switched off
    speechVoice: 'f'         // recorded voice: 'f' (female) | 'm' (male)
};

let successTimer = null;
let timerDuration = 5;

// ===== RANDOM =====
function seededShuffle(arr, seed) {
    let s = seed >>> 0;
    const rand = () => { s = Math.imul(1664525, s) + 1013904223 >>> 0; return s / 0x100000000; };
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function getDistractors(targetLetter, count) {
    const english    = gameState.language === 'en';
    const alphabet   = english ? EN_ALPHABET : HEBREW_ALPHABET;
    const confusable = (english ? EN_CONFUSABLE_MAP : CONFUSABLE_MAP)[targetLetter] || [];
    const pool = alphabet.filter(l => l !== targetLetter && !confusable.includes(l));
    return seededShuffle(pool, Math.floor(Date.now() / 10)).slice(0, count - 1);
}

function getButtons(targetLetter, count) {
    return seededShuffle([targetLetter, ...getDistractors(targetLetter, count)], Math.floor(Date.now()));
}

// ===== WORD POOL — no-repeat across sessions =====
// Tracks played word IDs in settings so words cycle fully before repeating.
async function getNextSessionWords(active, wordsPerGame, playedKey = 'playedWordIds') {
    const target = Math.min(wordsPerGame, active.length);

    let played = (await getSetting(playedKey)) || [];
    // Drop IDs that no longer exist in the active word list
    played = played.filter(id => active.some(w => w.id === id));

    // Words not yet played in this cycle
    let available = active.filter(w => !played.includes(w.id));

    // If not enough unplayed words to fill a session, start a fresh cycle
    if (available.length < target) {
        played = [];
        available = [...active];
        await setSetting(playedKey, []);
    }

    const seed = Math.floor(Date.now() / 1000);
    const session = seededShuffle(available, seed).slice(0, target);

    // Persist which words have now been scheduled
    await setSetting(playedKey, [...played, ...session.map(w => w.id)]);
    return session;
}

// ===== GAME FLOW =====
async function startGame() {
    showScreen('screen-game');
    document.getElementById('game-loading').style.display = 'flex';
    document.getElementById('game-content').style.display = 'none';

    timerDuration = (await getSetting('timerDuration')) ?? 5;
    const wordsPerGame = (await getSetting('wordsPerGame')) ?? 10;

    // Button layout — use saved settings, or auto-detect from screen width
    const isMobile = window.innerWidth <= 600;
    const savedCount = await getSetting('buttonsCount');
    const savedRows  = await getSetting('buttonsRows');
    gameState.buttonsCount = savedCount ?? 4;
    gameState.buttonsRows  = savedRows  ?? 1;

    // Hint settings
    const hintEnabled     = await getSetting('hintEnabled');
    const hintAfterErrors = await getSetting('hintAfterErrors');
    gameState.hintEnabled     = hintEnabled !== false; // default true
    gameState.hintAfterErrors = hintAfterErrors ?? 2;

    // Letter animation & player name
    gameState.letterAnimationEnabled = (await getSetting('letterAnimationEnabled')) !== false;
    const pnEnabled = (await getSetting('playerNameEnabled')) !== false;
    const pnValue   = (await getSetting('playerName')) || '';
    gameState.playerName = (pnEnabled && pnValue) ? pnValue : '';

    // Reset stats for new game
    gameState.wordStats = [];
    gameState.currentWordErrors = 0;
    gameState.currentLetterErrors = 0;
    gameState.wordTrack = {};
    gameState.session = null;

    const allWords = await getAllWords();
    const showSilent = await getSetting('showSilentLetterWords');
    const imageIds = await getAllImageIds();

    // Language
    gameState.language  = (await getSetting('language')) === 'en' ? 'en' : 'he';
    gameState.enDialect = (await getSetting('enDialect')) === 'uk' ? 'uk' : 'us';
    gameState.enSpeech  = (await getSetting('enSpeech')) !== false;
    gameState.heSpeech  = (await getSetting('heSpeech')) !== false;
    gameState.speechVoice = speechGender(await getSetting('speechVoice'));
    if (speechEnabled()) loadAudioPack(gameState.language, gameState.speechVoice);   // ready before the first word
    const english    = gameState.language === 'en';
    const enMaxLevel = (await getSetting('enMaxLevel')) ?? 1;

    let active = allWords.filter(w => {
        if (w.active === false) return false;
        if (!english && !String(w.word || '').trim()) return false;      // a picture with English words only
        if (!english && !showSilent && w.hasSilentLetter === true) return false;
        if (!w.imageURL && !imageIds.has(w.id)) return false;
        return true;
    });
    if (english) {
        // Swap the Hebrew text for the English word expected at this level
        active = active.map(w => {
            const pick = pickEnglish(w, enMaxLevel, gameState.enDialect);
            return pick ? { ...w, word: pick.text, heWord: w.word, enLevel: pick.level } : null;
        }).filter(Boolean);
    }
    if (active.length === 0) {
        showScreen('screen-start');
        alert(english
            ? 'אין מילים זמינות באנגלית ברמה שנבחרה. נסה להעלות את רמת המילים.'
            : 'אין מילים זמינות. נסה לשנות את הגדרת "מילים עם אות שקטה" בהגדרות.');
        return;
    }

    gameState.allWords = active;
    gameState.gameMode = (await getSetting('gameMode')) || 'letters';
    if (gameState.gameMode !== 'letters' && active.length < 2) {
        showScreen('screen-start');
        alert('מצב קריאה דורש לפחות 2 מילים פעילות עם תמונה.');
        return;
    }

    gameState.sessionWords = await getNextSessionWords(active, wordsPerGame,
        english ? 'playedWordIds_en' : 'playedWordIds');
    gameState.currentWordIndex = 0;
    gameState.skippedWordIds = new Set();

    gameState.session = {
        id:         'ses_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        startedAt:  Date.now(),
        playerName: gameState.playerName,
        gameMode:   gameState.gameMode,
        language:   gameState.language,
        settings: {
            enMaxLevel:       english ? enMaxLevel : undefined,
            enDialect:        english ? gameState.enDialect : undefined,
            speech:           speechEnabled(),
            buttonsCount:     gameState.buttonsCount,
            hintEnabled:      gameState.hintEnabled,
            hintAfterErrors:  gameState.hintAfterErrors,
            showSilentLetterWords: showSilent === true,
            wordsPerGame
        }
    };

    document.getElementById('game-loading').style.display = 'none';
    document.getElementById('game-content').style.display = 'flex';
    showCurrentWord();
}

function confirmStopGame() {
    if (confirm('לעצור את המשחק ולחזור לתפריט הראשי?')) {
        if (successTimer) { clearTimeout(successTimer); successTimer = null; }
        saveGameSession(false);
        showScreen('screen-start');
    }
}

// ===== SESSION TRACKING =====
function _track(wordId) {
    if (!gameState.wordTrack[wordId]) {
        gameState.wordTrack[wordId] = { timeMs: 0, errors: 0, hintShown: false, wrongPicks: [], letterErrors: {}, attempts: 0 };
    }
    return gameState.wordTrack[wordId];
}

// Add the time the current word has been on screen to its accumulator
function _accumulateWordTime() {
    const word = gameState.sessionWords[gameState.currentWordIndex];
    if (!word || !gameState.wordShownAt) return;
    _track(word.id).timeMs += Date.now() - gameState.wordShownAt;
    gameState.wordShownAt = 0;
}

// Persist the session to history (completed = child reached the end screen)
async function saveGameSession(completed) {
    const ses = gameState.session;
    if (!ses || ses.saved) return;
    if (gameState.wordStats.length === 0) return; // nothing was played — don't record
    ses.saved = true;
    const endedAt = Date.now();
    const record = {
        id:          ses.id,
        startedAt:   ses.startedAt,
        endedAt,
        durationMs:  endedAt - ses.startedAt,
        playerName:  ses.playerName || '',
        gameMode:    ses.gameMode,
        language:    ses.language || 'he',
        settings:    ses.settings,
        completed:   !!completed,
        wordsPlanned: gameState.sessionWords.length,
        words: gameState.wordStats.map(s => ({
            wordId:       s.wordId,
            word:         s.word,
            heWord:       s.heWord,
            category:     s.category,
            mode:         s.mode,
            timeMs:       s.timeMs,
            errors:       s.errors,
            hintShown:    s.hintShown,
            skipped:      s.wasSkipped,
            wrongPicks:   s.wrongPicks,
            letterErrors: s.letterErrors
        }))
    };
    try { await saveSession(record); } catch (e) { console.error('saveSession failed', e); }
}

function skipWord() {
    if (successTimer) { clearTimeout(successTimer); successTimer = null; }
    _accumulateWordTime();
    const popup = document.getElementById('popup-word-success');
    popup.classList.add('hidden');
    popup.querySelectorAll('.star').forEach(s => s.classList.remove('star-pop'));

    const word = gameState.sessionWords[gameState.currentWordIndex];
    if (!word) return;

    // Each word may be skipped only once — after that the button is disabled
    if (gameState.skippedWordIds.has(word.id)) return;
    gameState.skippedWordIds.add(word.id);

    // Remove from current position and append to the end
    // The child must eventually solve every word
    gameState.sessionWords.splice(gameState.currentWordIndex, 1);
    gameState.sessionWords.push(word);
    // currentWordIndex now points to what was the next word — no increment needed
    showCurrentWord();
}

function showCurrentWord() {
    const word = gameState.sessionWords[gameState.currentWordIndex];
    if (!word) { showEndScreen(); return; }

    gameState.currentLetterIndex = 0;
    gameState.correctLetters = new Array(word.word.length).fill('');
    gameState.disabledLetters = [];
    gameState.currentLetterErrors = 0;
    gameState.currentWordErrors = 0;
    gameState.wordShownAt = Date.now();
    _track(word.id).attempts++;

    // Progress
    const idx = gameState.currentWordIndex;
    const total = gameState.sessionWords.length;
    document.getElementById('progress-text').textContent = `מילה ${idx + 1} מתוך ${total}`;
    document.getElementById('progress-fill').style.width = `${(idx / total) * 100}%`;

    // Skip button — disabled once a word has already been moved to end
    const skipBtn = document.getElementById('skip-word-btn');
    if (skipBtn) {
        const alreadySkipped = gameState.skippedWordIds.has(word.id);
        skipBtn.disabled = alreadySkipped;
        skipBtn.style.opacity = alreadySkipped ? '0.35' : '1';
    }

    // Category
    const english = gameState.language === 'en';
    document.getElementById('category-icon').textContent = word.categoryIcon || '📦';
    document.getElementById('category-name').textContent =
        (english && EN_CATEGORY_NAMES[word.category]) || word.category || '';

    // Text direction of the word itself (the interface stays right-to-left)
    const dir = english ? 'ltr' : 'rtl';
    document.getElementById('word-slots').style.direction           = dir;
    document.getElementById('reading-word-display').style.direction = dir;
    document.getElementById('popup-word-label').style.direction     = dir;

    // Resolve mode for this word
    gameState.currentWordMode = gameState.gameMode === 'mixed'
        ? (Math.random() < 0.5 ? 'letters' : 'reading')
        : gameState.gameMode;
    const reading = gameState.currentWordMode === 'reading';
    document.getElementById('image-row').style.display             = reading ? 'none' : '';
    document.getElementById('word-slots').style.display            = reading ? 'none' : '';
    document.getElementById('letter-buttons').style.display        = reading ? 'none' : '';
    document.getElementById('reading-word-display').style.display  = reading ? '' : 'none';
    document.getElementById('image-choices').style.display         = reading ? '' : 'none';

    // "Hear the word" — only when building a word (in reading mode the child should read it).
    // The word is never said by itself: the child taps when he wants to hear it.
    const speakBtn = document.getElementById('speak-word-btn');
    const showSpeak = speechEnabled() && !reading;
    if (speakBtn) speakBtn.style.display = showSpeak ? '' : 'none';
    document.getElementById('image-row').classList.toggle('with-speak', showSpeak);
    // The picture itself says the word too: a bigger target for a small finger
    document.getElementById('word-image').classList.toggle('speaks', speechEnabled());

    if (reading) {
        renderReadingWord(word);
        return;
    }

    // Image
    loadWordImage(word);
    renderWordSlots();
    renderLetterButtons();
}

// Is the word read aloud in this game? Each language has its own setting.
function speechEnabled() {
    return gameState.language === 'en' ? gameState.enSpeech : gameState.heSpeech;
}

function speakWord(word) {
    if (!word || !speechEnabled()) return;
    // The recording of the word; the device voice for a word that has none
    sayWord(gameState.language === 'en' ? 'en' : 'he', word, gameState.speechVoice, gameState.enDialect);
}

function speakCurrentWord() {
    speakWord(gameState.sessionWords[gameState.currentWordIndex]);
}

// ===== READING MODE =====
// Show the word as text; the child picks the matching image out of several.
function renderReadingWord(word) {
    document.getElementById('reading-word-display').textContent = word.word;

    const count = Math.max(2, gameState.buttonsCount);
    // Distractors: other active words (different text), random
    const others = gameState.allWords.filter(w => w.id !== word.id && w.word !== word.word);
    const distractors = seededShuffle(others, Math.floor(Date.now())).slice(0, count - 1);
    const choices = seededShuffle([word, ...distractors], Math.floor(Date.now() / 7));

    const container = document.getElementById('image-choices');
    container.innerHTML = '';
    container.classList.toggle('cols-3', choices.length > 4);

    choices.forEach(w => {
        const card = document.createElement('div');
        card.className = 'image-choice';
        card.dataset.wordId = w.id;
        const img = document.createElement('img');
        img.src = createPlaceholderSVG(w.categoryIcon || '📷');
        img.alt = '';
        img.draggable = false;
        card.appendChild(img);
        getWordImageSrc(w).then(src => { if (src) img.src = src; });
        card.addEventListener('click', () => handleImageChoice(w, card));
        container.appendChild(card);
    });
}

function handleImageChoice(chosen, card) {
    if (card.classList.contains('disabled')) return;
    if (typeof getAudioCtx === 'function') getAudioCtx();
    const word = gameState.sessionWords[gameState.currentWordIndex];

    if (chosen.id === word.id) {
        playSuccess();
        card.classList.remove('choice-hint');
        card.classList.add('choice-correct');
        document.querySelectorAll('.image-choice').forEach(c => c.classList.add('disabled'));
        setTimeout(showWordSuccess, 500);
    } else {
        playError();
        card.classList.add('disabled', 'choice-wrong', 'btn-shake');
        const overlay = document.createElement('div');
        overlay.className = 'wrong-overlay';
        overlay.textContent = '✗';
        card.appendChild(overlay);
        gameState.currentWordErrors++;
        gameState.currentLetterErrors++;
        const tr = _track(word.id);
        tr.errors++;
        tr.wrongPicks.push({ target: word.word, chosen: chosen.word });
        setTimeout(() => card.classList.remove('btn-shake'), 400);
        if (gameState.hintEnabled && gameState.currentLetterErrors >= gameState.hintAfterErrors) {
            const correct = document.querySelector(`.image-choice[data-word-id="${word.id}"]`);
            if (correct) correct.classList.add('choice-hint');
            tr.hintShown = true;
        }
    }
}

async function loadWordImage(word) {
    const imgEl = document.getElementById('word-image');
    const placeholder = createPlaceholderSVG(word.categoryIcon || '📷');
    imgEl.src = placeholder;
    const src = await getWordImageSrc(word);
    if (src) imgEl.src = src;
}

function renderWordSlots() {
    const word = gameState.sessionWords[gameState.currentWordIndex];
    const container = document.getElementById('word-slots');
    container.innerHTML = '';
    word.word.split('').forEach((letter, i) => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot' + (gameState.correctLetters[i] ? ' filled' : '');
        slot.id = `slot-${i}`;
        slot.textContent = gameState.correctLetters[i] || '';
        container.appendChild(slot);
    });
}

function renderLetterButtons() {
    const word = gameState.sessionWords[gameState.currentWordIndex];
    if (gameState.currentLetterIndex >= word.word.length) return;
    const target = word.word[gameState.currentLetterIndex];

    const count = gameState.buttonsCount;
    const rows  = gameState.buttonsRows;
    const cols  = Math.ceil(count / rows);

    const buttons = getButtons(target, count);
    const container = document.getElementById('letter-buttons');
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    buttons.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.textContent = letter;
        btn.dataset.letter = letter;
        if (gameState.disabledLetters.includes(letter)) {
            btn.disabled = true;
            // Add semi-transparent overlay (letter still visible under it)
            const overlay = document.createElement('div');
            overlay.className = 'wrong-overlay';
            overlay.textContent = '✗';
            btn.appendChild(overlay);
        }
        btn.addEventListener('click', () => handleLetterClick(letter, btn));
        container.appendChild(btn);
    });
}

function handleLetterClick(letter, btn) {
    if (btn.disabled) return;
    if (typeof getAudioCtx === 'function') getAudioCtx(); // resume audio context
    const word = gameState.sessionWords[gameState.currentWordIndex];
    const target = word.word[gameState.currentLetterIndex];

    if (letter === target) {
        // Correct!
        playSuccess();
        btn.classList.add('btn-correct');
        btn.disabled = true;
        const slotIdx = gameState.currentLetterIndex;
        gameState.correctLetters[slotIdx] = letter;
        gameState.currentLetterIndex++;
        gameState.currentLetterErrors = 0; // reset for next letter
        gameState.disabledLetters = [];
        const slot   = document.getElementById(`slot-${slotIdx}`);
        const isLast = gameState.currentLetterIndex >= word.word.length;
        const landLetter = () => {
            if (slot) {
                slot.textContent = letter;
                slot.classList.add('filled', 'slot-pop');
                setTimeout(() => slot.classList.remove('slot-pop'), 400);
            }
            if (isLast) {
                setTimeout(showWordSuccess, 500);
            } else {
                setTimeout(renderLetterButtons, 300);
            }
        };
        if (gameState.letterAnimationEnabled && slot) {
            animateLetterToSlot(letter, btn, slot, landLetter);
        } else {
            landLetter();
        }
    } else {
        // Wrong
        playError();
        btn.disabled = true;
        btn.classList.add('btn-shake');
        const overlay = document.createElement('div');
        overlay.className = 'wrong-overlay';
        overlay.textContent = '✗';
        btn.appendChild(overlay);
        gameState.disabledLetters.push(letter);
        gameState.currentLetterErrors++;
        gameState.currentWordErrors++;
        const tr = _track(word.id);
        tr.errors++;
        tr.wrongPicks.push({ target, chosen: letter, pos: gameState.currentLetterIndex });
        tr.letterErrors[target] = (tr.letterErrors[target] || 0) + 1;
        setTimeout(() => btn.classList.remove('btn-shake'), 400);
        // Show hint if threshold reached
        if (gameState.hintEnabled && gameState.currentLetterErrors >= gameState.hintAfterErrors) {
            showLetterHint(target);
            tr.hintShown = true;
        }
    }
}

function showLetterHint(targetLetter) {
    document.querySelectorAll('.letter-btn').forEach(btn => {
        if (btn.dataset.letter === targetLetter && !btn.disabled) {
            btn.classList.add('btn-hint');
        }
    });
}

async function showWordSuccess() {
    playCelebration();
    timerDuration = (await getSetting('timerDuration')) ?? 5;

    // Record stats for this word (errors/time accumulate across a skip)
    const word = gameState.sessionWords[gameState.currentWordIndex];
    _accumulateWordTime();
    const tr = _track(word.id);
    gameState.wordStats.push({
        wordId:       word.id,
        word:         word.word,
        heWord:       word.heWord,
        category:     word.category     || '',
        categoryIcon: word.categoryIcon || '📦',
        errors:       tr.errors,
        wasSkipped:   gameState.skippedWordIds.has(word.id),
        mode:         gameState.currentWordMode,
        timeMs:       tr.timeMs,
        hintShown:    tr.hintShown,
        wrongPicks:   tr.wrongPicks,
        letterErrors: tr.letterErrors
    });

    // Personalised greeting
    const name = gameState.playerName;
    const english = gameState.language === 'en';
    document.getElementById('popup-congrats-text').textContent = english
        ? (name ? `Great job, ${name}!` : 'Great job!')
        : (name ? `כל הכבוד, ${name}!` : 'כל הכבוד!');
    // The solved word can be heard by tapping it or its picture (in both modes)
    const popupSpeak = document.getElementById('popup-speak-btn');
    if (popupSpeak) popupSpeak.style.display = speechEnabled() ? '' : 'none';
    document.getElementById('popup-word-display').classList.toggle('speaks', speechEnabled());

    // Populate word + image in popup
    document.getElementById('popup-word-label').textContent = word.word;
    const popupImg = document.getElementById('popup-word-image');
    if (popupImg) {
        popupImg.src = createPlaceholderSVG(word.categoryIcon || '📷');
        getWordImageSrc(word).then(url => { if (url && popupImg) popupImg.src = url; });
    }

    const popup = document.getElementById('popup-word-success');
    popup.classList.remove('hidden');
    popup.querySelectorAll('.star').forEach((s, i) => setTimeout(() => s.classList.add('star-pop'), i * 150));

    // Timer bar
    const bar = document.getElementById('timer-bar');
    bar.style.transition = 'none';
    bar.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
        bar.style.transition = `width ${timerDuration}s linear`;
        bar.style.width = '0%';
    }));
    successTimer = setTimeout(nextWord, timerDuration * 1000);
}

function nextWordNow() {
    if (successTimer) { clearTimeout(successTimer); successTimer = null; }
    nextWord();
}

function nextWord() {
    if (successTimer) { clearTimeout(successTimer); successTimer = null; }
    const popup = document.getElementById('popup-word-success');
    popup.classList.add('hidden');
    popup.querySelectorAll('.star').forEach(s => s.classList.remove('star-pop'));
    const bar = document.getElementById('timer-bar');
    bar.style.transition = 'none';
    bar.style.width = '100%';
    gameState.currentWordIndex++;
    if (gameState.currentWordIndex >= gameState.sessionWords.length) {
        showEndScreen();
    } else {
        showCurrentWord();
    }
}

function showEndScreen() {
    playCelebration();
    saveGameSession(true);
    document.getElementById('end-score').textContent = gameState.sessionWords.length;
    const name = gameState.playerName;
    document.getElementById('end-title-text').textContent = gameState.language === 'en'
        ? (name ? `Great job, ${name}!` : 'Great job!')
        : (name ? `כל הכבוד, ${name}!` : 'כל הכבוד!');
    showScreen('screen-end');
    launchFireworks(6000);
}

// ===== FIREWORKS =====
function launchFireworks(durationMs) {
    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = '';

    const particles = [];
    const COLORS = ['#FF4081','#FFD740','#40C4FF','#69F0AE','#FF6D00','#E040FB','#FFFFFF'];

    function spawnBurst() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        for (let i = 0; i < 60; i++) {
            const angle = (Math.PI * 2 * i) / 60;
            const speed = 2 + Math.random() * 5;
            particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                color,
                radius: 2 + Math.random() * 2
            });
        }
    }

    function spawnBurstGroup() {
        const count = 2 + Math.floor(Math.random() * 2); // 2-3 bursts at once
        for (let b = 0; b < count; b++) {
            // Concentrate in center 60% of width, top 65% of height
            const x = canvas.width  * 0.2 + Math.random() * canvas.width  * 0.6;
            const y = canvas.height * 0.1 + Math.random() * canvas.height * 0.55;
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            for (let i = 0; i < 80; i++) {
                const angle = (Math.PI * 2 * i) / 80;
                const speed = 2 + Math.random() * 6;
                particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    color,
                    radius: 2 + Math.random() * 2.5
                });
            }
        }
    }

    let burstInterval = setInterval(spawnBurstGroup, 350);
    spawnBurstGroup();

    let animId;
    let fadeStart = null;
    function animate(ts) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Fade out canvas itself during last 2s
        const fadeAlpha = fadeStart ? Math.max(0, 1 - (ts - fadeStart) / 2000) : 1;
        canvas.style.opacity = fadeAlpha;

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x  += p.vx;
            p.y  += p.vy;
            p.vy += 0.09; // gravity
            p.alpha -= 0.016;
            if (p.alpha <= 0) { particles.splice(i, 1); continue; }
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle   = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (fadeAlpha > 0) animId = requestAnimationFrame(animate);
        else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.display = 'none';
            canvas.style.opacity = 1;
        }
    }
    animate(performance.now());

    setTimeout(() => {
        clearInterval(burstInterval);
        fadeStart = performance.now();
    }, durationMs);
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ===== LETTER FLY ANIMATION =====
function animateLetterToSlot(letter, btnEl, slotEl, onDone) {
    const bR = btnEl.getBoundingClientRect();
    const sR = slotEl.getBoundingClientRect();
    const fly = document.createElement('div');
    fly.textContent = letter;
    fly.style.cssText = `
        position:fixed;
        left:${bR.left + bR.width  / 2}px;
        top:${bR.top  + bR.height / 2}px;
        transform:translate(-50%,-50%) scale(1);
        font-size:2.4rem; font-weight:900; font-family:inherit;
        color:white;
        background:linear-gradient(135deg,#43A047,#2E7D32);
        border-radius:14px; padding:6px 14px;
        box-shadow:0 4px 14px rgba(0,0,0,.3);
        z-index:999; pointer-events:none;
        transition:left .38s cubic-bezier(.34,1.3,.64,1),
                   top .38s cubic-bezier(.34,1.3,.64,1),
                   transform .38s cubic-bezier(.34,1.3,.64,1),
                   opacity .12s .28s;
    `;
    document.body.appendChild(fly);
    fly.getBoundingClientRect(); // force reflow before transition
    fly.style.left      = `${sR.left + sR.width  / 2}px`;
    fly.style.top       = `${sR.top  + sR.height / 2}px`;
    fly.style.transform = 'translate(-50%,-50%) scale(0.7)';
    fly.style.opacity   = '0';
    setTimeout(() => { fly.remove(); onDone(); }, 420);
}

// ===== START SCREEN — PLAYER NAME =====
async function initStartScreen() {
    const enabled = (await getSetting('playerNameEnabled')) !== false;
    const name    = (await getSetting('playerName')) || '';
    const section = document.getElementById('player-name-section');
    if (section) section.style.display = enabled ? 'flex' : 'none';
    const input = document.getElementById('player-name-input');
    if (input) input.value = name;
    updateWordFilterLabel();
    updateGameModeUI((await getSetting('gameMode')) || 'letters');
    updateLanguageUI((await getSetting('language')) === 'en' ? 'en' : 'he');
}

// ===== LANGUAGE =====
function updateLanguageUI(lang) {
    document.querySelectorAll('.lang-btn[data-lang]').forEach(btn => {
        btn.classList.toggle('active-mode', btn.dataset.lang === lang);
    });
    const enSection = document.getElementById('english-settings');
    if (enSection) enSection.style.opacity = lang === 'en' ? '1' : '0.55';
    updateStartLogo(lang);
}

// The logo of the start screen shows the first letters of the game's language: א ב ג / A B C.
// When the language changes the letters flip over one after the other, in reading order.
const LOGO_LETTERS = { he: ['ג', 'ב', 'א'], en: ['A', 'B', 'C'] };      // as seen from left to right
let _logoLang = null, _logoTimers = [];

function updateStartLogo(lang) {
    const slots = [...document.querySelectorAll('#start-logo span')];
    if (slots.length !== 3 || lang === _logoLang) return;
    const letters = LOGO_LETTERS[lang];
    const calm = _logoLang === null                                      // first time: no show
              || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    _logoLang = lang;
    _logoTimers.forEach(clearTimeout);                                   // a change in the middle of a change
    _logoTimers = [];
    slots.forEach((slot, i) => {
        slot.classList.remove('flip');
        if (calm) { slot.textContent = letters[i]; return; }
        const turn = lang === 'en' ? i : 2 - i;
        _logoTimers.push(setTimeout(() => {
            void slot.offsetWidth;                                       // lets the animation start again
            slot.classList.add('flip');
            _logoTimers.push(setTimeout(() => { slot.textContent = letters[i]; }, 180));
            _logoTimers.push(setTimeout(() => slot.classList.remove('flip'), 380));
        }, turn * 110));
    });
}

async function setLanguage(lang) {
    lang = lang === 'en' ? 'en' : 'he';
    await setSetting('language', lang);
    updateLanguageUI(lang);
    updateWordFilterLabel();
    if (document.querySelector('#screen-admin.active') && typeof showAdminToast === 'function')
        showAdminToast(lang === 'en' ? 'שפת המשחק: אנגלית' : 'שפת המשחק: עברית');
}

async function setEnMaxLevel(level) {
    level = Math.min(3, Math.max(1, parseInt(level) || 1));
    await setSetting('enMaxLevel', level);
    updateEnLevelUI(level);
    updateWordFilterLabel();
    if (document.querySelector('#screen-admin.active') && typeof showAdminToast === 'function')
        showAdminToast('אנגלית: ' + EN_LEVEL_LABELS[level]);
}

function updateEnLevelUI(level) {
    document.querySelectorAll('[data-enlevel]').forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.enlevel) === level);
    });
}

// ===== GAME MODE =====
const GAME_MODE_LABELS = { letters: '🔤 בניית מילה', reading: '📖 קריאה', mixed: '🔀 מעורב' };

function updateGameModeUI(mode) {
    document.querySelectorAll('.mode-btn[data-mode]').forEach(btn => {
        btn.classList.toggle('active-mode', btn.dataset.mode === mode);
    });
}

async function setGameMode(mode) {
    if (!GAME_MODE_LABELS[mode]) mode = 'letters';
    await setSetting('gameMode', mode);
    updateGameModeUI(mode);
    if (document.querySelector('#screen-admin.active') && typeof showAdminToast === 'function')
        showAdminToast(`מצב משחק: ${GAME_MODE_LABELS[mode]}`);
}

async function savePlayerName(val) {
    await setSetting('playerName', val.trim());
}

async function updateWordFilterLabel() {
    const label = document.getElementById('word-filter-label');
    if (!label) return;
    if ((await getSetting('language')) === 'en') {
        const level = (await getSetting('enMaxLevel')) ?? 1;
        label.textContent = 'מילים באנגלית: ' + EN_LEVEL_LABELS[level];
        updateEnLevelUI(level);
        return;
    }
    const showSilent = await getSetting('showSilentLetterWords');
    label.textContent = showSilent ? 'סינון מילים: הגייה מפורשת + אות שקטה' : 'סינון מילים: הגייה מפורשת בלבד';
}

async function openWordFilterPopup() {
    const english = (await getSetting('language')) === 'en';
    const heBlock = document.getElementById('word-filter-he');
    const enBlock = document.getElementById('word-filter-en');
    if (heBlock) heBlock.style.display = english ? 'none' : '';
    if (enBlock) enBlock.style.display = english ? '' : 'none';
    if (english) updateEnLevelUI((await getSetting('enMaxLevel')) ?? 1);
    const showSilent = await getSetting('showSilentLetterWords');
    const toggle = document.getElementById('word-filter-popup-toggle');
    if (toggle) toggle.checked = showSilent === true;
    const popup = document.getElementById('word-filter-popup');
    if (popup) popup.style.display = 'flex';
}

function closeWordFilterPopup(e) {
    if (e && e.target !== document.getElementById('word-filter-popup')) return;
    const popup = document.getElementById('word-filter-popup');
    if (popup) popup.style.display = 'none';
}

async function setShowSilentLetterWordsFromPopup(enabled) {
    await setSetting('showSilentLetterWords', enabled);
    updateWordFilterLabel();
    // sync settings screen toggle if open
    const settingsToggle = document.getElementById('silent-letter-toggle');
    if (settingsToggle) settingsToggle.checked = enabled;
    const settingsLabel = document.getElementById('silent-letter-label');
    if (settingsLabel) settingsLabel.textContent = enabled ? 'מופעל' : 'כבוי';
}

// ===== PARENT / TEACHER REPORT =====
function showParentReport() {
    const stats = gameState.wordStats;
    const totalWords    = stats.length;
    const totalErrors   = stats.reduce((sum, s) => sum + s.errors, 0);
    const perfectWords  = stats.filter(s => s.errors === 0 && !s.wasSkipped).length;
    const skippedCount  = stats.filter(s => s.wasSkipped).length;

    let html = `
        <div class="report-summary">
            <div class="report-stat">
                <span class="report-stat-num">${totalWords}</span>
                <span class="report-stat-lbl">מילים הושלמו</span>
            </div>
            <div class="report-stat">
                <span class="report-stat-num">${perfectWords}</span>
                <span class="report-stat-lbl">ללא שגיאות ⭐</span>
            </div>
            <div class="report-stat">
                <span class="report-stat-num">${totalErrors}</span>
                <span class="report-stat-lbl">סה"כ שגיאות</span>
            </div>
            <div class="report-stat">
                <span class="report-stat-num">${skippedCount}</span>
                <span class="report-stat-lbl">דולגו</span>
            </div>
        </div>`;

    if (stats.length > 0) {
        html += `<table class="report-table">
            <thead><tr>
                <th>מילה</th>
                <th>קטגוריה</th>
                <th>שגיאות</th>
                <th>זמן</th>
                <th></th>
            </tr></thead>
            <tbody>`;
        stats.forEach(s => {
            const errColor = s.errors === 0 ? '#2E7D32' : s.errors <= 2 ? '#F57F17' : '#C62828';
            const skippedBadge = s.wasSkipped
                ? ' <span style="font-size:.75rem;background:#FFF3E0;color:#E65100;border-radius:6px;padding:2px 6px;">דולג</span>'
                : '';
            const modeBadge = s.mode === 'reading'
                ? ' <span title="מצב קריאה" style="font-size:.75rem;background:#E3F2FD;color:#1565C0;border-radius:6px;padding:2px 6px;">📖</span>'
                : '';
            html += `<tr>
                <td><strong>${s.categoryIcon} ${s.word}</strong>${s.heWord ? ` <span style="color:#999;font-size:.85em;">(${s.heWord})</span>` : ''}${modeBadge}${skippedBadge}</td>
                <td>${s.category}</td>
                <td style="color:${errColor}; font-weight:bold;">${s.errors}</td>
                <td style="color:#666;">${formatSeconds(s.timeMs)}</td>
                <td>${s.errors === 0 ? '⭐' : ''}</td>
            </tr>`;
        });
        html += '</tbody></table>';
    } else {
        html += '<p style="text-align:center; color:#888; padding:20px;">אין נתונים להצגה</p>';
    }

    document.getElementById('report-content').innerHTML = html;
    document.getElementById('report-modal').classList.remove('hidden');
}

function formatSeconds(ms) {
    if (ms == null) return '';
    const sec = Math.round(ms / 1000);
    if (sec < 60) return sec + ' שנ\'';
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}

function closeParentReport() {
    document.getElementById('report-modal').classList.add('hidden');
}
