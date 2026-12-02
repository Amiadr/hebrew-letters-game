// Hebrew Letters Game - Admin Panel Logic

const EMOJI_LIST = [
    // 🐾 בעלי חיים — יבשה
    '🐾','🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸',
    '🐵','🙈','🐔','🐧','🐦','🦅','🦉','🦚','🦜','🦢','🦩','🦃','🐢','🦎','🐍',
    '🦖','🦕','🐊','🐘','🦣','🦛','🦏','🐪','🦒','🦓','🐆','🐅','🦬','🐂','🐄',
    '🐖','🐑','🐐','🦙','🦘','🦥','🦦','🦨','🦡','🦔','🐇','🐿️','🦫','🐓','🦤',
    // 🐾 בעלי חיים — ים ואוויר
    '🐠','🐡','🐟','🦈','🐬','🐳','🐋','🦭','🐙','🦑','🦞','🦀','🦐','🪸','🦋',
    '🐛','🐝','🪲','🐞','🦗','🕷️','🦂','🦟',
    // 📦 חפצים, כלים וטכנולוגיה
    '📦','🏠','🚪','🛏️','🪑','🛋️','🪞','🪟','🛁','🚿','🪥','🧴','🧼','🧹','🧺',
    '🧻','🧽','🔑','🗝️','🪝','🔧','🔨','🪛','🔩','⚙️','🧲','💡','🔦','🕯️','🪔',
    '📷','📱','🖥️','⌨️','📺','📻','📡','☎️','📞','🔭','🔬','🧪','🧫','🧬','💊',
    '🎨','🖌️','✏️','🖊️','📝','📚','📖','📌','📍','🗓️','📊','📈','🎒','🏺','🎁',
    '🧸','🪆','🎠','🎡','🎢','🎪','🎭','🎬','🎤','🎧','🎼','🎹','🥁','🎷','🎺',
    '🎸','🪗','🎻','🎲','🧩','♟️','🃏','🎯','🪃','🏹','🪁','🎮','🕹️','🃏','🎱',
    // 🌿 טבע, מזג אוויר ועולם
    '🌿','🌳','🌲','🌴','🌵','🎋','🌾','🍀','🍁','🍂','🌺','🌸','🌹','🌷','🌼',
    '🌻','💐','🌱','🪷','🪻','🍄','🌶️','🧅','🌰','🪨','🌊','🔥','❄️','💧','🍃',
    '☀️','🌙','⭐','🌟','💫','⚡','🌈','⛅','☁️','🌧️','⛈️','🌩️','🌨️','🌀','🌪️',
    '🏔️','⛰️','🌋','🏝️','🏜️','🌅','🌄','🌠','🌌','🌍','🌎','🌏','🌁','⛺','🪸',
    // 🍎 אוכל ושתייה
    '🍎','🍏','🍐','🍊','🍋','🍌','🍍','🥭','🍇','🍓','🫐','🍈','🍉','🍑','🍒',
    '🥝','🍅','🥥','🥑','🍆','🥦','🥬','🥒','🌽','🥕','🍠','🧅','🧄','🥜','🫘',
    '🍞','🥐','🥖','🫓','🥨','🧀','🥚','🍳','🧇','🥞','🧈','🥓','🍖','🍗','🌮',
    '🌯','🥙','🧆','🍜','🍝','🍛','🍲','🫕','🍱','🍣','🍤','🍙','🍚','🍘','🍥',
    '🧁','🎂','🍰','🍮','🍭','🍬','🍫','🍿','🧂','🍦','🍧','🍨','🍩','🍪','🫗',
    '☕','🍵','🧋','🥛','🍼','🧃','🥤','🧊','🍶','🍷','🥂','🫖','🍺','🥃','🧉',
    // 👋 גוף, בריאות ואנשים
    '👋','👁️','👂','🦷','💪','🦵','🦶','🤲','👐','🙌','👏','🤝','👍','✌️','🫶',
    '❤️','🧠','🦴','👃','🫦','👣','💅','🦾','💊','🩺','🩹','🏥','🚑','🧬','🩻',
    '👶','🧒','👦','👧','🧑','👨','👩','👴','👵','👨‍👩‍👧','🧑‍⚕️','🧑‍🏫','🧑‍🍳','🧑‍🎨','🧑‍🚒',
    // 😊 פרצופים ורגשות
    '😀','😁','😂','🤣','😊','😎','😍','🥰','😘','🤗','🤩','🥳','😴','🤔','😬',
    '😱','😭','😤','🤪','🥹','😇','🤓','😏','🙄','😐','🫠','🥸','😵','🤯','🫡',
    // 🏆 פעילויות וספורט
    '⭐','🎵','🏆','🎈','🎊','💫','🏅','🥇','🥈','🥉','🎖️','🏵️','🎗️','🎀','🎉',
    '⚽','🏀','🏈','⚾','🎾','🏐','🏉','🥊','🥋','🎽','🏒','🏓','🏸','🏹','🎯',
    '🛷','⛸️','🎿','⛷️','🏂','🏊','🚵','🧗','🎣','🤿','🏋️','🤸','🚴','🏄','🧘',
    // 🚗 תחבורה
    '🚗','🚕','🛻','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🚚','🚛','🚜','🏍️',
    '🛵','🚲','🛴','🛹','🛼','🚂','🚃','🚄','🚇','🚊','🚀','🛸','✈️','🚁','🛶',
    '⛵','🚤','🛥️','🛳️','🚢','🛰️','🪂','⛽','🚏','🛣️','🌉','🗺️','🧭','⚓','🚧',
    // 🏡 מקומות ומבנים
    '🏡','🏠','🏢','🏣','🏤','🏥','🏦','🏨','🏪','🏫','🏭','🏯','🏰','⛩️','🕌',
    '🕍','⛪','💒','🗼','🗽','🗿','🏟️','🎠','🎡','🎢','🎪','🌆','🌇','🌃','🌉',
    // 👗 ביגוד ואביזרים
    '👒','🎩','🧢','⛑️','🪖','🧣','🧤','🧥','👚','👕','👔','👗','👘','🥻','👙',
    '🩱','🩲','🩳','👖','🩴','👞','👟','🥾','👠','👡','👢','🥿','👑','💍','💎',
];


let adminWords = [];
let pendingNewImage = null;
let pendingDeleteImage = false;
let editingWordId = null;
let selectedCategoryIcon = '⭐';
let newCatSelectedIcon = '⭐';
let currentSearchTerm = '';
let currentSearchPage = 1;

// ===== INIT / OPEN =====
async function openAdmin() {
    showScreen('screen-admin');
    showAdminTab('tab-words');
    await refreshAdminList();
}

async function refreshAdminList() {
    adminWords = await getAllWords();
    adminWords.sort((a, b) => {
        const ha = hebrewText(a), hb = hebrewText(b);
        if (!ha !== !hb) return ha ? -1 : 1;       // pictures without a Hebrew word come last
        return ha ? ha.localeCompare(hb, 'he') : wordDisplayName(a).localeCompare(wordDisplayName(b), 'en');
    });
    renderAdminList();
    await refreshCategorySelect();
}

// ===== A PICTURE WITHOUT A HEBREW WORD =====
// The Hebrew word is optional: a picture may have English words only (the Hebrew game skips it).
// Such a picture is named, sorted and compared by its English word.
function hebrewText(word) {
    return String((word && word.word) || '').trim();
}

// The easiest English word of the picture, or ''
function primaryEnglishText(word) {
    const variants = getEnglishVariants(word);
    return variants.length ? variants.reduce((best, v) => (v.level < best.level ? v : best)).text : '';
}

function wordDisplayName(word) {
    return hebrewText(word) || primaryEnglishText(word);
}

// What makes two pictures "the same word" (duplicate check, merge): the Hebrew text, else the English one
function wordKey(word) {
    const he = hebrewText(word);
    if (he) return he;
    const en = primaryEnglishText(word);
    return en ? 'en:' + en : '';
}

// The title of a card: the Hebrew word, or the English one for a picture without Hebrew
function adminCardTitle(word) {
    const he = hebrewText(word);
    if (he) {
        return `<button class="admin-card-word admin-speak" onclick="speakAdminWord('${word.id}')" title="${word.heRecording ? 'שמע את ההקלטה שלכם' : 'שמע את המילה כפי שתוקרא במשחק'}">${_escAttr(he)}<span class="admin-speak-icon">${word.heRecording ? '🎙️' : '🔊'}</span></button>`;
    }
    const en = primaryEnglishText(word);
    const own = !!(word.enRecordings && word.enRecordings[en]);
    return `<button class="admin-card-word en admin-speak" onclick="speakAdminEnglish('${en}', '', '${word.id}')" title="${own ? 'שמע את ההקלטה שלכם' : 'Listen'}">${en}<span class="admin-speak-icon">${own ? '🎙️' : '🔊'}</span></button>`;
}

function _escAttr(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ===== TABS =====
function showAdminTab(tabId) {
    document.querySelectorAll('.admin-tab-panel').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active-tab'));
    document.getElementById(tabId).style.display = '';
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active-tab');
}

// ===== WORD LIST =====
function renderAdminList() {
    const container = document.getElementById('admin-word-list');
    container.innerHTML = '';
    const countEl = document.getElementById('admin-word-count');
    if (adminWords.length === 0) {
        container.innerHTML = '<p class="admin-empty">אין מילים עדיין. הוסף מילה חדשה!</p>';
        if (countEl) countEl.textContent = '';
        return;
    }
    // Search box: keep only words whose Hebrew or English text contains what was typed.
    // Filters: silent letter (Hebrew) and the level of the English word.
    const query = adminSearchQuery();
    const filters = adminListFilters();
    const filtered = !!(filters.silent || filters.en);
    const shown = adminWords.filter(w => (!query || adminWordMatches(w, query)) && adminWordPassesFilters(w, filters));
    if (countEl) countEl.textContent = query || filtered ? `${shown.length} מתוך ${adminWords.length}` : `${adminWords.length} מילים`;
    if (shown.length === 0) {
        container.innerHTML = `<p class="admin-empty">אין מילים שמתאימות ${filtered ? (query ? 'לחיפוש ולסינון' : 'לסינון') : 'לחיפוש'}.</p>`;
        return;
    }
    shown.forEach(word => {
        const isActive = word.active !== false;
        const card = document.createElement('div');
        card.className = 'admin-word-card' + (isActive ? '' : ' inactive');
        card.dataset.wordId = word.id;
        card.innerHTML = `
            <div class="admin-card-img-wrap">
                <img id="admin-img-${word.id}" src="${createPlaceholderSVG(word.categoryIcon||'📷')}" alt="${_escAttr(wordDisplayName(word))}" class="admin-card-img"/>
            </div>
            <div class="admin-card-info">
                <div class="admin-card-word-row">
                    ${adminCardTitle(word)}
                    <label class="admin-active-toggle" onclick="event.stopPropagation()">
                        <input type="checkbox" ${isActive ? 'checked' : ''}
                               onchange="toggleWordActive('${word.id}', this.checked)">
                        <span class="admin-toggle-slider"></span>
                    </label>
                </div>
                <div class="admin-card-en">${adminEnglishChips(word)}</div>
                <div class="admin-card-cat-row">
                    <div class="admin-card-cat">${word.categoryIcon||''} ${word.category||''}</div>
                    <div class="admin-toggle-label ${isActive ? 'active' : 'inactive'}">${isActive ? 'פעיל' : 'מושבת'}</div>
                </div>
            </div>
            <div class="admin-card-actions">
                <button class="admin-btn-edit" onclick="openEditWord('${word.id}')">✏️ עריכה</button>
                <button class="admin-btn-delete" onclick="confirmDeleteWord('${word.id}')">🗑️</button>
            </div>`;
        container.appendChild(card);
        getWordImageSrc(word).then(url => {
            const img = document.getElementById(`admin-img-${word.id}`);
            if (img && url) img.src = url;
        });
    });
}

// ===== CATEGORY SELECT =====
async function refreshCategorySelect(keepValue) {
    const cats = await getCategories();
    const select = document.getElementById('input-category');
    const prev = keepValue || select?.value;
    if (!select) return;
    select.innerHTML = '';
    cats.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.name;
        opt.textContent = cat.icon + ' ' + cat.name;
        select.appendChild(opt);
    });
    if (prev && [...select.options].some(o => o.value === prev)) select.value = prev;
    onCategorySelectChange();
}

function onCategorySelectChange() {
    const select = document.getElementById('input-category');
    if (!select) return;
    const val = select.value;
    // Update the icon preview next to the select
    getCategories().then(cats => {
        const cat = cats.find(c => c.name === val);
        const iconEl = document.getElementById('selected-cat-icon-preview');
        if (iconEl) iconEl.textContent = cat ? cat.icon : '⭐';
        selectedCategoryIcon = cat ? cat.icon : '⭐';
    });
}

// ===== CATEGORY MANAGER MODAL =====
async function openCategoryManager() {
    await renderCategoryManagerList();
    renderIconPicker('new-cat-icon-grid', newCatSelectedIcon, (icon) => {
        newCatSelectedIcon = icon;
        document.getElementById('new-cat-icon-preview').textContent = icon;
    });
    document.getElementById('new-cat-name').value = '';
    document.getElementById('cat-manager-modal').classList.remove('hidden');
}

function closeCategoryManager() {
    document.getElementById('cat-manager-modal').classList.add('hidden');
}

async function renderCategoryManagerList() {
    const cats = await getCategories();
    const container = document.getElementById('cat-manager-list');
    container.innerHTML = '';
    cats.forEach((cat, idx) => {
        const row = document.createElement('div');
        row.className = 'cat-manager-row';
        row.innerHTML = `
            <button class="cat-icon-btn" onclick="openIconPickerForCat(${idx})"
                    id="cat-icon-btn-${idx}" title="שנה איקון">${cat.icon}</button>
            <span class="cat-manager-name">${cat.name}</span>
            <button class="cat-delete-btn" onclick="deleteCategoryAt(${idx})" title="מחק קטגוריה">🗑️</button>`;
        container.appendChild(row);
    });
}

let editingCatIndex = -1;

async function openIconPickerForCat(idx) {
    editingCatIndex = idx;
    const cats = await getCategories();
    const currentIcon = cats[idx]?.icon || '⭐';
    renderIconPicker('edit-cat-icon-grid', currentIcon, async (icon) => {
        const c = await getCategories();
        c[idx].icon = icon;
        await saveCategories(c);
        const btn = document.getElementById(`cat-icon-btn-${idx}`);
        if (btn) btn.textContent = icon;
        await refreshCategorySelect();
    });
    document.getElementById('edit-cat-icon-popup').classList.remove('hidden');
}

function closeEditCatIconPopup() {
    document.getElementById('edit-cat-icon-popup').classList.add('hidden');
    editingCatIndex = -1;
}

async function deleteCategoryAt(idx) {
    const cats = await getCategories();
    const cat = cats[idx];
    const inUse = adminWords.some(w => w.category === cat.name);
    if (inUse) {
        alert(`הקטגוריה "${cat.name}" בשימוש. לא ניתן למחוק.`);
        return;
    }
    if (!confirm(`למחוק את הקטגוריה "${cat.name}"?`)) return;
    cats.splice(idx, 1);
    await saveCategories(cats);
    await renderCategoryManagerList();
    await refreshCategorySelect();
}

async function saveNewCategory() {
    const name = document.getElementById('new-cat-name').value.trim();
    if (!name) { alert('יש להזין שם קטגוריה'); return; }
    const cats = await getCategories();
    if (cats.some(c => c.name === name)) { alert('קטגוריה זו כבר קיימת'); return; }
    cats.push({ name, icon: newCatSelectedIcon });
    await saveCategories(cats);
    await renderCategoryManagerList();
    await refreshCategorySelect(name);
    document.getElementById('new-cat-name').value = '';
    showAdminToast(`הקטגוריה "${name}" נוספה`);
}

// ===== ICON PICKER =====
function renderIconPicker(containerId, selectedIcon, onSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    // ── Custom free-text emoji input (spans full grid width) ──
    const customRow = document.createElement('div');
    customRow.style.cssText = 'grid-column:1/-1; display:flex; gap:8px; align-items:center; padding:4px 2px 8px; border-bottom:1px solid #E0E0E0; margin-bottom:4px;';
    const lbl = document.createElement('label');
    lbl.style.cssText = 'font-size:.82rem; color:#666; white-space:nowrap; flex-shrink:0;';
    lbl.textContent = 'אמוג\'י חופשי:';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.placeholder = 'הדבק/הקלד כל אמוג\'י 😊';
    inp.style.cssText = 'flex:1; padding:5px 8px; border:2px solid #E0E0E0; border-radius:8px; font-size:1.2rem; outline:none; font-family:inherit; direction:ltr; text-align:center;';
    inp.addEventListener('focus', () => inp.style.borderColor = '#1976D2');
    inp.addEventListener('blur',  () => inp.style.borderColor = '#E0E0E0');
    inp.addEventListener('input', () => {
        // Take the first grapheme cluster (emoji or character) from the input
        const first = [...inp.value.trim()][0];
        if (!first) return;
        container.querySelectorAll('.icon-pick-btn').forEach(b => b.classList.remove('selected'));
        onSelect(first);
    });
    customRow.appendChild(lbl);
    customRow.appendChild(inp);
    container.appendChild(customRow);

    // ── Emoji grid ──
    EMOJI_LIST.forEach(emoji => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'icon-pick-btn' + (emoji === selectedIcon ? ' selected' : '');
        btn.textContent = emoji;
        btn.onclick = () => {
            container.querySelectorAll('.icon-pick-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            inp.value = '';   // clear custom input when grid item chosen
            onSelect(emoji);
        };
        container.appendChild(btn);
    });
}

// ===== ADD / EDIT WORD =====
function openAddWord() {
    editingWordId = null;
    pendingNewImage = null;
    pendingDeleteImage = false;
    document.getElementById('form-title').textContent = 'הוסף מילה חדשה';
    document.getElementById('input-word').value = '';
    document.getElementById('input-silent-letter').checked = false;
    fillEnglishInputs(null);
    fillHeSpeechInput(null);
    fillRecordingControls(null);
    clearImagePreview();
    clearImageSearch();
    document.getElementById('img-search-term').value = '';
    refreshCategorySelect();
    document.getElementById('word-form-modal').classList.remove('hidden');
}

async function toggleWordActive(id, isActive) {
    const word = await getWord(id);
    if (!word) return;
    word.active = isActive;
    if (id.startsWith('def_')) {
        const cf = new Set(word._customFields || []);
        cf.add('active');
        word._customFields = Array.from(cf);
    }
    await saveWord(word);
    const card = document.querySelector(`.admin-word-card[data-word-id="${id}"]`);
    if (card) {
        card.classList.toggle('inactive', !isActive);
        const label = card.querySelector('.admin-toggle-label');
        if (label) {
            label.textContent = isActive ? 'פעיל' : 'מושבת';
            label.className = 'admin-toggle-label ' + (isActive ? 'active' : 'inactive');
        }
    }
}

// ===== THE TWO TABS OF THE WORD FORM =====
// 'word': the word itself (text, English words, category, picture).  'rec': the recordings of its words.
function showFormTab(tab) {
    ['word', 'rec'].forEach(name => {
        document.getElementById('form-tab-' + name).style.display = name === tab ? '' : 'none';
        document.querySelector(`[data-form-tab="${name}"]`).classList.toggle('active', name === tab);
    });
    if (tab === 'rec') {
        renderRecordingRows();
        ensureHebrewPackChecked();
    }
}

// ===== RECORDINGS TAB OF THE WORD FORM =====
// One row per word of the picture: the Hebrew word, and every English word typed in the first tab.
// A row is identified by its key: 'he', or 'en:<english text>'. When the form is saved the recordings are kept
// on the word: word.heRecording (a WAV data URL) and word.enRecordings ({ english text: data URL }).
// A recording belongs to the text it was made for: when that word is changed in the form, the recording is no longer
// used and is dropped when the form is saved. Until then a warning under the changed field offers to put the word back,
// or to keep the recording for the new text (see orphanedRecordings).
//   heText: the Hebrew text the Hebrew recording was made for.
//   enHome: english text → index (0..2) of the level input that word was in, so it can be put back.
let formRecordings = { he: null, heText: '', en: {}, enHome: {} };
let _recTarget = null;          // key of the row that is recording or being processed
let _recBusy = false;           // waiting for the microphone or processing: the buttons are disabled
let _recTicker = null;
let _recLeft = 0;               // seconds left in the recording
let _recFormRun = 0;            // changes whenever the form is opened or closed; a result from an earlier run is dropped
let _recNote = null;            // { key, text, error }: the latest message, shown in its row

const REC_MESSAGES = {
    unsupported: 'הדפדפן הזה לא תומך בהקלטה.',
    denied:      'אין גישה למיקרופון. אשרו את הגישה בדפדפן ונסו שוב.',
    nomic:       'לא נמצא מיקרופון במכשיר.',
    failed:      'ההקלטה לא הצליחה. נסו שוב.'
};

// The words that can be recorded now, as typed in the first tab
function recRowWords() {
    const rows = [];
    const he = document.getElementById('input-word').value.trim();
    if (he) rows.push({ key: 'he', lang: 'he', text: he });
    const seen = new Set();
    readEnglishInputs().forEach((text, i) => {
        if (!text || seen.has(text)) return;
        seen.add(text);
        rows.push({ key: 'en:' + text, lang: 'en', text, level: i + 1 });
    });
    return rows;
}

function currentHebrewWord() {
    return document.getElementById('input-word').value.trim();
}

// The Hebrew recording, as long as the word is still the one it was made for
function formHeRecording() {
    return formRecordings.he && formRecordings.heText === currentHebrewWord() ? formRecordings.he : null;
}

function getFormRecording(key) {
    return key === 'he' ? formHeRecording() : (formRecordings.en[key.slice(3)] || null);
}

function setFormRecording(key, dataURL) {
    if (key === 'he') {
        formRecordings.he = dataURL || null;
        formRecordings.heText = dataURL ? currentHebrewWord() : '';
        return;
    }
    const text = key.slice(3);
    if (dataURL) {
        formRecordings.en[text] = dataURL;
        const home = readEnglishInputs().indexOf(text);
        if (home >= 0) formRecordings.enHome[text] = home;
    } else {
        delete formRecordings.en[text];
        delete formRecordings.enHome[text];
    }
}

// The English words the picture will have once the form is saved
function formEnglishTexts() {
    const inputs = readEnglishInputs(), values = inputs.filter(Boolean);
    const same = other => JSON.stringify(inputs) === JSON.stringify(other);
    // The built-in list (untouched, or put back): it includes words the form does not show (the other dialect)
    const original = originalEnglishValues(editingWordId);
    if (original && same(original)) return new Set([...values, ...getEnglishVariants({ id: editingWordId }).map(v => v.text)]);
    if (!same(initialEnValues)) return new Set(values);
    const word = editingWordId ? adminWords.find(w => w.id === editingWordId) : null;
    return new Set([...values, ...getEnglishVariants(word).map(v => v.text)]);
}

// ===== THE ORIGINAL WORDS OF A BUILT-IN PICTURE =====
// A built-in picture (id def_...) always has its original Hebrew word and English words in the game's own files,
// and the built-in recordings are found by the text of the word. So the original can be put back at any time,
// however many times the word was changed, and nothing has to be kept for that.
function originalHebrewWord(id) {
    if (!id || !String(id).startsWith('def_') || typeof DEFAULT_GAME_DATA === 'undefined') return '';
    const entry = (DEFAULT_GAME_DATA.words || []).find(w => w.id === id);
    return (entry && entry.word) || '';
}

// The three level inputs as the built-in list fills them, or null for a picture that is not built-in
function originalEnglishValues(id) {
    if (!id || !String(id).startsWith('def_') || !EN_DEFAULT_WORDS[id]) return null;
    return englishInputValues(getEnglishVariants({ id }), formEnDialect);
}

function restoreOriginalHebrew() {
    document.getElementById('input-word').value = originalHebrewWord(editingWordId);
    onWordInputChange();
}

function restoreOriginalEnglish() {
    const values = originalEnglishValues(editingWordId);
    if (!values) return;
    [1, 2, 3].forEach(l => { document.getElementById('input-en-' + l).value = values[l - 1]; });
    onEnInputChange();
}

// A line under the Hebrew word / the English words when they differ from the original ones
function renderOriginalWordHints() {
    const boxes = { he: document.getElementById('orig-he'), en: document.getElementById('orig-en') };
    if (!boxes.he || !boxes.en) return;
    boxes.he.innerHTML = '';
    boxes.en.innerHTML = '';
    const line = (box, label, words, handler) => {
        const el = document.createElement('div');
        el.className = 'orig-line';
        const text = document.createElement('span');
        text.append(label + ' ');
        words.forEach((w, i) => {
            if (i) text.append(', ');
            const word = document.createElement('bdi');
            word.textContent = w.text;
            text.append(word);
            if (w.note) text.append(` (${w.note})`);
        });
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = '↩ החזר';
        button.onclick = handler;
        el.append(text, button);
        box.appendChild(el);
    };
    const he = originalHebrewWord(editingWordId);
    // Not when the warning above it already offers to put the same word back
    const warned = formRecordings.he && formRecordings.heText === he;
    if (he && he !== currentHebrewWord() && !warned) line(boxes.he, 'המילה המקורית:', [{ text: he }], restoreOriginalHebrew);
    const en = originalEnglishValues(editingWordId);
    if (en && en.some(Boolean) && JSON.stringify(en) !== JSON.stringify(readEnglishInputs())) {
        const words = en.map((text, i) => ({ text, note: `רמה ${i + 1}` })).filter(w => w.text);
        line(boxes.en, words.length > 1 ? 'המילים המקוריות:' : 'המילה המקורית:', words, restoreOriginalEnglish);
    }
}

// Recordings whose word was changed or removed in the form: they will be dropped on save.
// Returns [{ lang, oldText, newText, home }]  (newText: what is written there now, '' when the word was removed)
function orphanedRecordings() {
    const list = [];
    const he = currentHebrewWord();
    if (formRecordings.he && formRecordings.heText && formRecordings.heText !== he)
        list.push({ lang: 'he', oldText: formRecordings.heText, newText: he });
    const texts = formEnglishTexts(), values = readEnglishInputs();
    Object.keys(formRecordings.en).forEach(text => {
        if (texts.has(text)) return;
        const home = formRecordings.enHome[text];
        list.push({ lang: 'en', oldText: text, home, newText: home != null ? values[home] : '' });
    });
    return list;
}

// "Put the word back": the field returns to the word the recording was made for
function restoreRecordedWord(lang, oldText) {
    if (lang === 'he') {
        document.getElementById('input-word').value = oldText;
        onWordInputChange();
        return;
    }
    const home = formRecordings.enHome[oldText];
    if (home == null) return;
    document.getElementById('input-en-' + (home + 1)).value = oldText;
    onEnInputChange();
}

// "Keep the recording": it now belongs to the new text (a spelling fix, not another word)
function keepRecordingForNewWord(lang, oldText) {
    if (lang === 'he') {
        formRecordings.heText = currentHebrewWord();
    } else {
        const home = formRecordings.enHome[oldText];
        const newText = home != null ? readEnglishInputs()[home] : '';
        if (!newText || formRecordings.en[newText]) return;
        formRecordings.en[newText] = formRecordings.en[oldText];
        formRecordings.enHome[newText] = home;
        delete formRecordings.en[oldText];
        delete formRecordings.enHome[oldText];
    }
    renderRecordingRows();
}

// The warnings under the Hebrew word and under the English words (first tab)
function renderRecordingWarnings() {
    const boxes = { he: document.getElementById('rec-warn-he'), en: document.getElementById('rec-warn-en') };
    if (!boxes.he || !boxes.en) return;
    boxes.he.innerHTML = '';
    boxes.en.innerHTML = '';
    orphanedRecordings().forEach(o => {
        const warn = document.createElement('div');
        warn.className = 'rec-warn';
        const text = document.createElement('div');
        text.textContent = o.newText
            ? `⚠️ למילה "${o.oldText}" יש הקלטה שלכם. המילה שונתה, ולכן ההקלטה תימחק בשמירה.`
            : `⚠️ למילה "${o.oldText}" יש הקלטה שלכם. המילה הוסרה, ולכן ההקלטה תימחק בשמירה.`;
        warn.appendChild(text);
        const button = (label, handler) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = label;
            b.onclick = handler;
            warn.appendChild(b);
        };
        if (o.lang === 'he' || o.home != null) button(`↩ החזר את "${o.oldText}"`, () => restoreRecordedWord(o.lang, o.oldText));
        if (o.newText && (o.lang === 'he' || !formRecordings.en[o.newText]))
            button(`השאר את ההקלטה ל"${o.newText}"`, () => keepRecordingForNewWord(o.lang, o.oldText));
        boxes[o.lang].appendChild(warn);
    });
}

function setRecNote(key, text, isError) {
    _recNote = text ? { key, text, error: !!isError } : null;
    renderRecordingRows();
}

function _recRowKey(button) {
    return button.closest('.rec-word-row').dataset.recKey;
}

function renderRecordingRows() {
    const box = document.getElementById('rec-rows');
    if (!box) return;
    const rows = recRowWords();
    const recording = isRecordingWord(), canRecord = canRecordAudio();
    box.innerHTML = '';
    let lastLang = null, ownCount = 0;
    const iconButton = (label, title, handler, extraClass, disabled) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'rec-icon-btn' + (extraClass ? ' ' + extraClass : '');
        b.textContent = label;
        b.title = title;
        b.setAttribute('aria-label', title);
        b.disabled = !!disabled;
        b.onclick = () => handler(b);
        return b;
    };
    rows.forEach(row => {
        if (row.lang !== lastLang) {
            const title = document.createElement('div');
            title.className = 'rec-section-title';
            title.textContent = row.lang === 'he' ? 'עברית' : 'אנגלית';
            box.appendChild(title);
            lastLang = row.lang;
        }
        const own = !!getFormRecording(row.key);
        if (own) ownCount++;
        const active = _recTarget === row.key;
        const note = _recNote && _recNote.key === row.key ? _recNote : null;

        const el = document.createElement('div');
        el.className = 'rec-word-row';
        el.dataset.recKey = row.key;
        const info = document.createElement('div');
        info.className = 'rec-word-info';
        const word = document.createElement('div');
        word.className = 'rec-word' + (row.lang === 'en' ? ' en' : '');
        word.textContent = row.text;
        const status = document.createElement('div');
        status.className = 'rec-word-status' + (note && note.error ? ' error' : own ? ' own' : '');
        status.textContent = (row.lang === 'en' ? `רמה ${row.level} · ` : '')
                           + (note ? note.text : own ? 'ההקלטה שלכם' : 'קול ממוחשב');
        info.append(word, status);
        el.appendChild(info);

        el.appendChild(iconButton('▶', 'השמע', playRecRow, '', recording || _recBusy));
        const micOn = active && recording;
        el.appendChild(iconButton(micOn ? `⏹ ${_recLeft}` : '🎙️', micOn ? 'סיים את ההקלטה' : own ? 'הקלט מחדש' : 'הקלט',
            toggleRecRow, 'rec-mic' + (micOn ? ' recording' : ''), !canRecord || _recBusy || (recording && !active)));
        if (own && !active) el.appendChild(iconButton('🗑️', 'מחק את ההקלטה', deleteRecRow, '', recording || _recBusy));
        box.appendChild(el);
    });
    if (rows.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'rec-empty';
        empty.textContent = 'כתבו קודם את המילה בלשונית "המילה". אחר כך תופיע כאן שורה לכל מילה, בעברית ובאנגלית.';
        box.appendChild(empty);
    }
    document.getElementById('rec-unsupported').style.display = canRecord || rows.length === 0 ? 'none' : '';
    document.getElementById('form-tab-rec-count').textContent = ownCount ? ` · ${ownCount}` : '';
    renderRecordingWarnings();
    renderOriginalWordHints();
    updateHeSpeechVisibility();
}

// Called when the form opens (word: the word being edited, or null for a new word)
function fillRecordingControls(word) {
    _recFormRun++;
    clearInterval(_recTicker);
    cancelWordRecording();
    _recBusy = false;
    _recTarget = null;
    _recNote = null;
    formRecordings = {
        he: (word && word.heRecording) || null,
        heText: (word && word.heRecording && word.word) || '',
        en: { ...((word && word.enRecordings) || {}) },
        enHome: {}
    };
    showFormTab('word');
    renderRecordingRows();
}

async function toggleRecRow(button) {
    const key = _recRowKey(button);
    if (_recBusy) return;
    if (isRecordingWord()) { if (_recTarget === key) finishWordRecording(); return; }
    const run = _recFormRun;
    _recBusy = true;
    _recTarget = key;
    setRecNote(key, 'מחכה למיקרופון...');
    try {
        await startWordRecording(finishWordRecording);
    } catch (e) {
        if (run !== _recFormRun) return;
        _recBusy = false;
        _recTarget = null;
        setRecNote(key, REC_MESSAGES[e.message] || REC_MESSAGES.failed, true);
        return;
    }
    if (run !== _recFormRun) { cancelWordRecording(); return; }     // the form was closed while waiting for permission
    _recBusy = false;
    _recLeft = Math.round(REC_MAX_MS / 1000);
    setRecNote(key, 'מקליט... אמרו את המילה ולחצו ⏹ לסיום.');
    clearInterval(_recTicker);
    _recTicker = setInterval(() => {
        _recLeft -= 1;
        const mic = document.querySelector('#rec-rows .rec-mic.recording');
        if (_recLeft > 0 && isRecordingWord()) { if (mic) mic.textContent = `⏹ ${_recLeft}`; }
        else clearInterval(_recTicker);
    }, 1000);
}

async function finishWordRecording() {
    if (!isRecordingWord() || _recBusy) return;
    clearInterval(_recTicker);
    const run = _recFormRun, key = _recTarget;
    _recBusy = true;
    const pending = stopWordRecording();      // the recording ends now; processing takes a moment
    setRecNote(key, 'מעבד...');
    const result = await pending;
    if (run !== _recFormRun) return;          // the form was closed or reopened meanwhile
    _recBusy = false;
    _recTarget = null;
    if (!result) {
        setRecNote(key, 'לא נשמע קול. נסו שוב, קרוב יותר למיקרופון.', true);
        return;
    }
    setFormRecording(key, result.dataURL);
    setRecNote(key, `הוקלט (${result.seconds.toFixed(1)} שניות). יישמר כשתשמרו את המילה.`);
    playRecKey(key);
}

// Plays the row the way the game would: your recording, else the built-in recording or the device voice
async function playRecKey(key) {
    const row = recRowWords().find(r => r.key === key);
    if (!row) return;
    if (row.lang === 'he') {
        const heSpeech = document.getElementById('input-he-speech').value.trim();
        return sayAdminWord('he', { word: row.text, heSpeech, heRecording: formHeRecording() });
    }
    const dialect = (await getSetting('enDialect')) === 'uk' ? 'uk' : 'us';
    return sayAdminWord('en', { word: row.text, enRecordings: formRecordings.en }, dialect);
}

function playRecRow(button) {
    playRecKey(_recRowKey(button));
}

function deleteRecRow(button) {
    const key = _recRowKey(button);
    setFormRecording(key, null);
    stopWordAudio();
    setRecNote(key, 'ההקלטה תימחק כשתשמרו את המילה.');
}

// ===== HEBREW READ-ALOUD IN THE FORM AND ON THE CARDS =====
// The optional "text to read aloud" corrects the device voice for this word. It is a fallback for those who do not
// record: it is offered (folded) only for a word that has no built-in recording and no recording of yours,
// on a device that has a Hebrew voice. A word that already has such a text always shows it.
let _hePackChecked = false;     // the built-in Hebrew recordings were loaded (or could not be): now we know which words have one

function ensureHebrewPackChecked() {
    if (_hePackChecked) return;
    adminSpeechVoice()
        .then(gender => loadAudioPack('he', gender))
        .then(() => { _hePackChecked = true; updateHeSpeechVisibility(); });
}

function hasBuiltInHebrewRecording(text) {
    return !!text && !!(_recordedClip('he', 'f', text) || _recordedClip('he', 'm', text));
}

function updateHeSpeechVisibility() {
    const group = document.getElementById('he-speech-group');
    const input = document.getElementById('input-he-speech');
    if (!group || !input) return;
    const word = document.getElementById('input-word').value.trim();
    const needed = _hePackChecked && !!word && !!getHebrewVoice() && !formHeRecording() && !hasBuiltInHebrewRecording(word);
    group.style.display = input.value.trim() || needed ? '' : 'none';
}

function fillHeSpeechInput(word) {
    const group = document.getElementById('he-speech-group');
    const input = document.getElementById('input-he-speech');
    if (input) input.value = (word && word.heSpeech) || '';
    if (group) group.open = !!(word && word.heSpeech);
    updateHeSpeechPlaceholder();
    updateHeSpeechVisibility();
}

function updateHeSpeechPlaceholder() {
    const input = document.getElementById('input-he-speech');
    if (!input) return;
    const plain = document.getElementById('input-word').value.trim();
    input.placeholder = HE_NIQQUD[plain] || plain || '';
}

async function adminSpeechVoice() {
    return speechGender(await getSetting('speechVoice'));
}

// Says a word the way the game would: its recording, or the device voice when it has none
async function sayAdminWord(lang, word, dialect) {
    const said = await sayWord(lang, word, await adminSpeechVoice(), dialect);
    if (said === 'none') {
        showAdminToast(lang === 'he' ? '🔇 למילה הזו אין הקלטה, ובמכשיר הזה אין קול בעברית'
                                     : '🔇 למילה הזו אין הקלטה, והדפדפן לא יכול להקריא אותה');
    }
    return said;
}

// Speaks what the game would speak for the word currently in the form
function speakFormWord() {
    const word = document.getElementById('input-word').value.trim();
    const heSpeech = document.getElementById('input-he-speech').value.trim();
    if (!word && !heSpeech) return;
    sayAdminWord('he', { word, heSpeech });
}

function speakAdminWord(id) {
    const word = adminWords.find(w => w.id === id);
    if (word) sayAdminWord('he', word);
}

// English words on a card: one small button per word, so "box" and "crate" can be heard separately.
// The dialect matters only for a word without a recording, which the device voice reads.
function adminEnglishChips(word) {
    const seen = new Set();
    if (!hebrewText(word)) seen.add(primaryEnglishText(word));      // already shown as the title of the card
    const variants = getEnglishVariants(word).filter(v => !seen.has(v.text) && seen.add(v.text));
    const own = word.enRecordings || {};
    return variants.map(v =>
        `<button class="admin-en-chip admin-speak" onclick="speakAdminEnglish('${v.text}', '${v.dialect || ''}', '${word.id}')" title="${own[v.text] ? 'שמע את ההקלטה שלכם' : 'Listen'}">${v.text}<span class="admin-speak-icon">${own[v.text] ? '🎙️' : '🔊'}</span></button>`
    ).join('');
}

async function speakAdminEnglish(text, dialect, wordId) {
    const word = wordId ? adminWords.find(w => w.id === wordId) : null;
    sayAdminWord('en', { word: text, enRecordings: word && word.enRecordings },
        dialect || ((await getSetting('enDialect')) === 'uk' ? 'uk' : 'us'));
}

// ===== SEARCH BOX ABOVE THE WORD LIST =====
function adminSearchQuery() {
    const input = document.getElementById('admin-word-search');
    return input ? stripNiqqud(input.value).trim().toLowerCase() : '';
}

function adminWordMatches(word, query) {
    if (stripNiqqud(hebrewText(word)).toLowerCase().includes(query)) return true;
    return getEnglishVariants(word).some(v => v.text.includes(query));
}

// ===== FILTERS ABOVE THE WORD LIST =====
// silent (the Hebrew word): '' | 'yes' | 'no' (with / without a silent letter) | 'none' (no Hebrew word)
// en: '' | '1' | '2' | '3' (has a word at exactly this level) | 'none' (no English word)
function adminListFilters() {
    const read = id => {
        const select = document.getElementById(id);
        if (!select) return '';
        select.classList.toggle('active', !!select.value);      // a filter that is on stands out
        return select.value;
    };
    return { silent: read('admin-filter-silent'), en: read('admin-filter-en') };
}

function adminWordPassesFilters(word, filters) {
    if (filters.silent) {
        const hasHebrew = !!hebrewText(word);
        if (filters.silent === 'none') { if (hasHebrew) return false; }
        // A picture without a Hebrew word has no silent letter to speak of: it is in neither group
        else if (!hasHebrew || (word.hasSilentLetter === true) !== (filters.silent === 'yes')) return false;
    }
    if (filters.en) {
        const levels = getEnglishVariants(word).map(v => v.level);
        if (filters.en === 'none' ? levels.length > 0 : !levels.includes(Number(filters.en))) return false;
    }
    return true;
}

function clearAdminSearch() {
    const input = document.getElementById('admin-word-search');
    if (!input) return;
    input.value = '';
    renderAdminList();
    input.focus();
}

// ===== ENGLISH WORDS IN THE FORM =====
// One input per level. Untouched inputs keep the built-in translation (so future updates still apply);
// once the user edits them, the word stores its own list in word.enWords.
let initialEnValues = ['', '', ''];

function readEnglishInputs() {
    return [1, 2, 3].map(l => _cleanEnglish(document.getElementById('input-en-' + l).value));
}

let formEnDialect = 'us';       // the dialect whose words the form shows

// A list of English variants → the three level inputs (the first word of each level, in this dialect)
function englishInputValues(variants, dialect) {
    const values = ['', '', ''];
    variants
        .filter(v => !v.dialect || v.dialect === dialect)
        .forEach(v => { if (v.level >= 1 && v.level <= 3 && !values[v.level - 1]) values[v.level - 1] = v.text; });
    return values;
}

async function fillEnglishInputs(word) {
    formEnDialect = (await getSetting('enDialect')) === 'uk' ? 'uk' : 'us';
    const values = englishInputValues(getEnglishVariants(word), formEnDialect);
    [1, 2, 3].forEach(l => { document.getElementById('input-en-' + l).value = values[l - 1]; });
    initialEnValues = values;
    // Where each recorded English word sits in the form, so it can be put back if it is changed
    Object.keys(formRecordings.en).forEach(text => {
        const home = values.indexOf(text);
        if (home >= 0) formRecordings.enHome[text] = home;
    });
    onEnInputChange();
}

function onEnInputChange() {
    const hint = document.getElementById('en-level-hint');
    if (!hint) return;
    const notes = [];
    [1, 2, 3].forEach(l => {
        const text = _cleanEnglish(document.getElementById('input-en-' + l).value);
        const suggested = text ? suggestEnglishLevel(text) : null;
        if (suggested && suggested !== l) notes.push(`"${text}" נראית כמו מילה ברמה ${suggested}`);
    });
    hint.textContent = notes.length
        ? '💡 ' + notes.join(' · ') + ' (המלצה בלבד)'
        : 'כתבו את המילה בעמודת הרמה שלה. אפשר למלא יותר מעמודה אחת אם לתמונה יש מילה קלה ומילה מתקדמת.';
    hint.style.color = notes.length ? '#E65100' : '#aaa';
    renderRecordingRows();      // the recordings tab has one row per English word
}

async function openEditWord(id) {
    editingWordId = id;
    pendingNewImage = null;
    pendingDeleteImage = false;
    const word = adminWords.find(w => w.id === id);
    if (!word) return;
    document.getElementById('form-title').textContent = 'ערוך מילה';
    document.getElementById('input-word').value = word.word || '';
    document.getElementById('input-silent-letter').checked = word.hasSilentLetter === true;
    fillEnglishInputs(word);
    fillHeSpeechInput(word);
    fillRecordingControls(word);
    clearImagePreview();
    clearImageSearch();
    document.getElementById('img-search-term').value = '';
    await refreshCategorySelect(word.category);
    const url = await getWordImageSrc(word);
    if (url) showImagePreview(url, false);
    document.getElementById('word-form-modal').classList.remove('hidden');
}

function closeWordForm() {
    document.getElementById('word-form-modal').classList.add('hidden');
    _recFormRun++;
    clearInterval(_recTicker);
    cancelWordRecording();          // releases the microphone if a recording was left running
    stopWordAudio();
    _recBusy = false;
    _recTarget = null;
    _recNote = null;
    formRecordings = { he: null, heText: '', en: {}, enHome: {} };
    pendingNewImage = null;
    pendingDeleteImage = false;
    editingWordId = null;
    clearImageSearch();
}

function clearImagePreview(userAction = false) {
    document.getElementById('img-preview').src = '';
    document.getElementById('img-preview-wrap').style.display = 'none';
    document.getElementById('img-placeholder').style.display = 'flex';
    const replEl = document.getElementById('img-upload-replace');
    if (replEl) replEl.style.display = 'none';
    pendingNewImage = null;
    if (userAction && editingWordId) pendingDeleteImage = true;
}

function showImagePreview(url, isNew = true) {
    document.getElementById('img-preview').src = url;
    document.getElementById('img-preview-wrap').style.display = 'block';
    document.getElementById('img-placeholder').style.display = 'none';
    const replEl = document.getElementById('img-upload-replace');
    if (replEl) replEl.style.display = '';
    if (isNew) pendingNewImage = { url };
}

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        showImagePreview(ev.target.result, true);
        pendingNewImage = { dataURL: ev.target.result };
    };
    reader.readAsDataURL(file);
    e.target.value = '';
}

async function saveWordForm() {
    const wordText = document.getElementById('input-word').value.trim();
    const categoryName = document.getElementById('input-category').value;

    // An error is shown in the tab where it can be fixed
    // The Hebrew word is optional, but a picture needs at least one word
    if (!wordText && formEnglishTexts().size === 0) { showFormTab('word'); showFormError('יש להזין מילה, בעברית או באנגלית'); return; }
    if (isRecordingWord() || _recBusy) { showFormTab('rec'); showFormError('סיימו את ההקלטה לפני השמירה'); return; }
    if (!editingWordId && !pendingNewImage) { showFormTab('word'); showFormError('יש לבחור תמונה'); return; }

    // Last chance before a recording is lost because its word was changed or removed
    const lost = orphanedRecordings();
    if (lost.length) {
        const names = lost.map(o => `"${o.oldText}"`).join(', ');
        const message = lost.length === 1
            ? `ההקלטה שלכם למילה ${names} תימחק, כי המילה שונתה או הוסרה.\nלשמור בכל זאת?`
            : `ההקלטות שלכם למילים ${names} יימחקו, כי המילים שונו או הוסרו.\nלשמור בכל זאת?`;
        if (!confirm(message)) { showFormTab('word'); return; }
    }

    // Category icon
    const cats = await getCategories();
    const cat = cats.find(c => c.name === categoryName);
    const catIcon = cat?.icon || '⭐';

    // Duplicate word check: by the Hebrew word, or by the English one for a picture without Hebrew
    const firstEnglish = readEnglishInputs().find(Boolean) || '';
    const myKey = wordText || (firstEnglish ? 'en:' + firstEnglish : '');
    const duplicate = myKey ? adminWords.find(w => w.id !== editingWordId && wordKey(w) === myKey) : null;
    if (duplicate) {
        const existUrl = await getWordImageSrc(duplicate);
        const newUrl = pendingNewImage?.dataURL || pendingNewImage?.url || null;
        if (await confirmDuplicate(wordText || firstEnglish, existUrl, newUrl)) {
            await deleteWordById(duplicate.id);
        } else return;
    }

    const isEditing = !!editingWordId;
    const id = editingWordId || ('word_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));

    // Fetch existing word to preserve fields (imageURL, dateAdded, active, etc.)
    const existingWord = isEditing ? (await getWord(id)) : null;
    const customFields = new Set(existingWord?._customFields || []);

    const wordData = {
        ...(existingWord || {}),
        id,
        word: wordText,
        category: categoryName || 'אחר',
        categoryIcon: catIcon,
        dateAdded: existingWord?.dateAdded || new Date().toISOString().split('T')[0],
        active: existingWord?.active !== undefined ? existingWord.active : true,
        hasSilentLetter: !!wordText && document.getElementById('input-silent-letter').checked
    };

    // English: store only if the user actually changed the fields
    const enValues = readEnglishInputs();
    const originalEn = originalEnglishValues(id);
    if (originalEn && JSON.stringify(enValues) === JSON.stringify(originalEn)) {
        delete wordData.enWords;        // the original words were put back: the built-in list is used again
    } else if (JSON.stringify(enValues) !== JSON.stringify(initialEnValues)) {
        wordData.enWords = enValues
            .map((text, i) => ({ text, level: i + 1 }))
            .filter(v => v.text);
    }

    // Hebrew read-aloud text (optional). Empty → the built-in vocalised form is used.
    const heSpeechText = document.getElementById('input-he-speech').value.trim();
    if (heSpeechText && wordText) wordData.heSpeech = heSpeechText;
    else delete wordData.heSpeech;

    // Own recordings (optional). They are played before any other voice.
    const heRecording = formHeRecording();
    if (heRecording) wordData.heRecording = heRecording;
    else delete wordData.heRecording;
    // English: only for words this picture still has, so a recording never stays behind for a word that was replaced
    const enTexts = new Set(getEnglishVariants(wordData).map(v => v.text));
    const enRecordings = {};
    Object.entries(formRecordings.en).forEach(([text, dataURL]) => { if (dataURL && enTexts.has(text)) enRecordings[text] = dataURL; });
    if (Object.keys(enRecordings).length) wordData.enRecordings = enRecordings;
    else delete wordData.enRecordings;

    // Track which fields the user changed on an existing default word
    if (isEditing && existingWord?.id?.startsWith('def_')) {
        if (wordText     !== existingWord.word)            customFields.add('word');
        if (wordText     === originalHebrewWord(id))       customFields.delete('word');      // the original word was put back
        if (categoryName !== existingWord.category)        customFields.add('category');
        if (wordData.hasSilentLetter !== existingWord.hasSilentLetter) customFields.add('hasSilentLetter');
    }

    if (pendingDeleteImage) {
        // User explicitly removed the image → delete from DB
        await deleteImage(id);
        wordData.imageURL = null;
        wordData._defWordVersion = existingWord?._defWordVersion ?? 0;
    } else if (pendingNewImage?.dataURL) {
        // Locally uploaded image → store in IndexedDB, clear any stale external URL
        await saveImage({ id, dataURL: pendingNewImage.dataURL });
        wordData.imageURL = null;
    } else if (pendingNewImage?.url) {
        // External URL — try to download and save locally so it works offline
        const dataURL = await fetchImageAsDataURL(pendingNewImage.url);
        if (dataURL) {
            await saveImage({ id, dataURL });
            wordData.imageURL = null;
        } else {
            await deleteImage(id);
            wordData.imageURL = pendingNewImage.url;
        }
    }
    // else: no new image selected → existing image preserved via spread above

    // Track image change only for default words
    if ((pendingDeleteImage || pendingNewImage) && id.startsWith('def_')) {
        customFields.add('image');
    }

    wordData._customFields = Array.from(customFields);

    await saveWord(wordData);
    closeWordForm();
    await refreshAdminList();
    showAdminToast(isEditing ? 'המילה עודכנה בהצלחה' : 'המילה נוספה בהצלחה');
}

function showFormError(msg) {
    const el = document.getElementById('form-error');
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 3000);
}

// ===== IMAGE SEARCH =====
let imageSearchTimeout = null;

function onWordInputChange() {
    clearTimeout(imageSearchTimeout);
    const val = document.getElementById('input-word').value.trim();
    updateHeSpeechPlaceholder();
    renderRecordingRows();
    if (!val) return;
    // Prefill search term if empty
    const st = document.getElementById('img-search-term');
    if (!st.value.trim()) st.value = val;
}

async function triggerImageSearch() {
    const searchTerm = document.getElementById('img-search-term').value.trim()
                    || document.getElementById('input-word').value.trim()
                    || readEnglishInputs().find(Boolean) || '';
    if (!searchTerm) { showFormError('הזן מילת חיפוש'); return; }

    currentSearchTerm = searchTerm;
    currentSearchPage = 1;

    const wrap = document.getElementById('img-search-results');
    wrap.innerHTML = '<div class="search-loading">🔍 מחפש תמונות...</div>';
    wrap.style.display = 'grid';

    const results = await searchImages(searchTerm, 20, 1);
    wrap.innerHTML = '';

    if (results.length === 0) {
        wrap.innerHTML = '<p class="search-empty">לא נמצאו תמונות. נסה מילה באנגלית.</p>';
        return;
    }

    appendSearchResults(wrap, results);
    if (results.length >= 20) addLoadMoreButton(wrap);
}

function appendSearchResults(wrap, results) {
    results.forEach(r => {
        const div = document.createElement('div');
        div.className = 'search-img-item';
        div.title = r.title;
        if (r.attribution) div.dataset.attribution = r.attribution;
        const img = document.createElement('img');
        img.src = r.url;
        img.alt = r.title;
        img.loading = 'lazy';
        img.onerror = () => div.style.display = 'none';
        div.addEventListener('click', (e) => selectSearchImage(r.url, e.currentTarget, r.attribution || ''));
        div.appendChild(img);
        wrap.appendChild(div);
    });
}

function addLoadMoreButton(wrap) {
    const btnWrap = document.createElement('div');
    btnWrap.id = 'load-more-wrap';
    btnWrap.style.cssText = 'grid-column:1/-1;text-align:center;padding:6px 0;';
    const btn = document.createElement('button');
    btn.id = 'load-more-btn';
    btn.type = 'button';
    btn.className = 'btn-search-img';
    btn.style.width = '100%';
    btn.textContent = '⬇ טען עוד תמונות';
    btn.onclick = loadMoreImages;
    btnWrap.appendChild(btn);
    wrap.appendChild(btnWrap);
}

async function loadMoreImages() {
    if (!currentSearchTerm) return;
    currentSearchPage++;

    const wrap = document.getElementById('img-search-results');
    const oldBtn = document.getElementById('load-more-wrap');
    if (oldBtn) oldBtn.remove();

    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'load-more-loading';
    loadingDiv.className = 'search-loading';
    loadingDiv.style.gridColumn = '1/-1';
    loadingDiv.textContent = '🔍 טוען עוד תמונות...';
    wrap.appendChild(loadingDiv);

    const results = await searchImages(currentSearchTerm, 20, currentSearchPage);
    loadingDiv.remove();

    if (results.length === 0) {
        const noMore = document.createElement('p');
        noMore.className = 'search-empty';
        noMore.style.gridColumn = '1/-1';
        noMore.textContent = 'אין עוד תמונות להצגה';
        wrap.appendChild(noMore);
        return;
    }

    appendSearchResults(wrap, results);
    if (results.length >= 20) addLoadMoreButton(wrap);
}

function selectSearchImage(url, el, attribution) {
    showImagePreview(url, true);
    pendingNewImage = { url };
    document.querySelectorAll('.search-img-item').forEach(i => i.classList.remove('selected'));
    if (el) el.classList.add('selected');
    const attrEl = document.getElementById('img-attribution-line');
    if (attrEl) {
        attrEl.textContent = attribution || '';
        attrEl.style.display = attribution ? '' : 'none';
    }
}

function clearImageSearch() {
    const wrap = document.getElementById('img-search-results');
    if (wrap) { wrap.innerHTML = ''; wrap.style.display = 'none'; }
    const attrEl = document.getElementById('img-attribution-line');
    if (attrEl) { attrEl.textContent = ''; attrEl.style.display = 'none'; }
    currentSearchTerm = '';
    currentSearchPage = 1;
}

// ===== DUPLICATE MODAL =====
function confirmDuplicate(word, existingUrl, newUrl) {
    return new Promise(resolve => {
        const modal = document.getElementById('duplicate-modal');
        document.getElementById('dup-word').textContent = word;
        document.getElementById('dup-existing-img').src = existingUrl || '';
        const newWrap = document.getElementById('dup-new-wrap');
        document.getElementById('dup-new-img').src = newUrl || '';
        newWrap.style.display = newUrl ? 'block' : 'none';
        modal.classList.remove('hidden');
        const cleanup = () => modal.classList.add('hidden');
        document.getElementById('dup-btn-confirm').onclick = () => { cleanup(); resolve(true); };
        document.getElementById('dup-btn-cancel').onclick = () => { cleanup(); resolve(false); };
    });
}

// ===== DELETE =====
function confirmDeleteWord(id) {
    const name = wordDisplayName(adminWords.find(w => w.id === id));
    if (confirm(`למחוק את המילה "${name}"?`)) {
        deleteWordById(id).then(() => { refreshAdminList(); showAdminToast('המילה נמחקה'); });
    }
}

// ===== SETTINGS =====
async function loadSettings() {
    const dur = (await getSetting('timerDuration')) ?? 5;
    document.getElementById('timer-slider').value = dur;
    document.getElementById('timer-value-label').textContent = dur + ' שניות';

    const key = (await getSetting('pixabayKey')) || '';
    document.getElementById('pixabay-key-input').value = key;
    updatePixabayStatus(key);

    const unsplashKey = (await getSetting('unsplashKey')) || '';
    document.getElementById('unsplash-key-input').value = unsplashKey;
    updateApiKeyStatus('unsplash-status', unsplashKey, 'Unsplash');

    const pexelsKey = (await getSetting('pexelsKey')) || '';
    document.getElementById('pexels-key-input').value = pexelsKey;
    updateApiKeyStatus('pexels-status', pexelsKey, 'Pexels');

    const wordsCount = (await getSetting('wordsPerGame')) ?? 10;
    const activeCount = (await getAllWords()).filter(w => w.active !== false).length;
    const maxWords = Math.max(activeCount, 3);
    const input = document.getElementById('words-count-input');
    input.max = maxWords;
    input.value = Math.min(wordsCount, maxWords);
    const rangeLabel = document.getElementById('words-count-range-label');
    if (rangeLabel) rangeLabel.textContent = `מילים (3–${maxWords})`;
    updateWordsCountPresets(Math.min(wordsCount, maxWords));

    const savedCount = (await getSetting('buttonsCount')) ?? 4;
    const savedRows  = (await getSetting('buttonsRows'))  ?? 1;
    updateButtonsCountUI(savedCount);
    updateButtonsRowsUI(savedRows);

    // Game mode (letters / reading / mixed)
    if (typeof updateGameModeUI === 'function')
        updateGameModeUI((await getSetting('gameMode')) || 'letters');

    // Language + English settings
    updateLanguageUI((await getSetting('language')) === 'en' ? 'en' : 'he');
    updateEnLevelUI((await getSetting('enMaxLevel')) ?? 1);
    updateEnDialectUI((await getSetting('enDialect')) === 'uk' ? 'uk' : 'us');
    const spToggle = document.getElementById('en-speech-toggle');
    if (spToggle) {
        const on = (await getSetting('enSpeech')) !== false;
        spToggle.checked = on;
        const lbl = document.getElementById('en-speech-label');
        if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
    }
    await updateHeSpeechUI();
    updateSpeechVoiceUI(await adminSpeechVoice());

    // Player name enabled
    const pnEnabled = await getSetting('playerNameEnabled');
    const pnToggle  = document.getElementById('player-name-enabled-toggle');
    if (pnToggle) {
        const on = pnEnabled !== false;
        pnToggle.checked = on;
        const lbl = document.getElementById('player-name-enabled-label');
        if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
    }

    // Silent letter words
    const slEnabled = await getSetting('showSilentLetterWords');
    const slToggle  = document.getElementById('silent-letter-toggle');
    if (slToggle) {
        const on = slEnabled === true;
        slToggle.checked = on;
        const lbl = document.getElementById('silent-letter-label');
        if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
    }

    // Letter animation
    const laEnabled = await getSetting('letterAnimationEnabled');
    const laToggle  = document.getElementById('letter-animation-toggle');
    if (laToggle) {
        const on = laEnabled !== false;
        laToggle.checked = on;
        const lbl = document.getElementById('letter-animation-label');
        if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
    }

    // Hint settings
    const hintEnabled     = await getSetting('hintEnabled');
    const hintAfterErrors = (await getSetting('hintAfterErrors')) ?? 2;
    const hintToggle = document.getElementById('hint-enabled-toggle');
    if (hintToggle) {
        const on = hintEnabled !== false;
        hintToggle.checked = on;
        const lbl = document.getElementById('hint-enabled-label');
        if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
        const sec = document.getElementById('hint-errors-section');
        if (sec) { sec.style.opacity = on ? '1' : '0.4'; sec.style.pointerEvents = on ? '' : 'none'; }
    }
    updateHintPresetsUI(hintAfterErrors);
}

function updateButtonsCountUI(count) {
    document.querySelectorAll('[data-btns]').forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.btns) === count);
    });
}

function updateButtonsRowsUI(rows) {
    document.querySelectorAll('[data-rows]').forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.rows) === rows);
    });
}

async function setButtonsCount(n) {
    await setSetting('buttonsCount', n);
    updateButtonsCountUI(n);
    showAdminToast(`${n} כפתורי אותיות בכל שאלה`);
}

async function setButtonsRows(n) {
    await setSetting('buttonsRows', n);
    updateButtonsRowsUI(n);
    showAdminToast(n === 1 ? 'כפתורים בשורה אחת' : 'כפתורים ב-2 שורות');
}

function updateWordsCountPresets(val) {
    const n = parseInt(val);
    document.querySelectorAll('.words-count-preset').forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.count) === n);
    });
}

async function setWordsPerGame(n) {
    await setSetting('wordsPerGame', n);
    document.getElementById('words-count-input').value = n;
    updateWordsCountPresets(n);
    showAdminToast(`המשחק יכלול ${n} מילים`);
}

async function saveWordsPerGame(val) {
    const input = document.getElementById('words-count-input');
    const maxAllowed = parseInt(input.max) || 50;
    const n = Math.max(3, Math.min(maxAllowed, parseInt(val) || 20));
    input.value = n;
    await setSetting('wordsPerGame', n);
    updateWordsCountPresets(n);
    showAdminToast(`המשחק יכלול ${n} מילים`);
}

async function onTimerSliderChange() {
    const val = parseInt(document.getElementById('timer-slider').value);
    document.getElementById('timer-value-label').textContent = val + ' שניות';
    await setSetting('timerDuration', val);
    showAdminToast('ההגדרות נשמרו');
}

async function savePixabayKey() {
    const key = document.getElementById('pixabay-key-input').value.trim();
    await setSetting('pixabayKey', key);
    updatePixabayStatus(key);
    showAdminToast(key ? 'מפתח Pixabay נשמר' : 'מפתח Pixabay נמחק');
}

async function saveUnsplashKey() {
    const key = document.getElementById('unsplash-key-input').value.trim();
    await setSetting('unsplashKey', key);
    updateApiKeyStatus('unsplash-status', key, 'Unsplash');
    showAdminToast(key ? 'מפתח Unsplash נשמר' : 'מפתח Unsplash נמחק');
}

async function savePexelsKey() {
    const key = document.getElementById('pexels-key-input').value.trim();
    await setSetting('pexelsKey', key);
    updateApiKeyStatus('pexels-status', key, 'Pexels');
    showAdminToast(key ? 'מפתח Pexels נשמר' : 'מפתח Pexels נמחק');
}

function updateApiKeyStatus(elementId, key, serviceName) {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (key) {
        el.textContent = '✅ ' + serviceName + ' פעיל';
        el.style.color = '#2E7D32';
    } else {
        el.textContent = '⚪ לא מוגדר';
        el.style.color = '#888';
    }
}

function updatePixabayStatus(key) {
    const el = document.getElementById('pixabay-status');
    if (!el) return;
    if (key) {
        el.textContent = '✅ Pixabay פעיל';
        el.style.color = '#2E7D32';
    } else {
        el.textContent = '⚪ Wikimedia Commons (ברירת מחדל)';
        el.style.color = '#888';
    }
}

// ===== PLAYER NAME & ANIMATION SETTINGS =====
async function setPlayerNameEnabled(enabled) {
    await setSetting('playerNameEnabled', enabled);
    const lbl = document.getElementById('player-name-enabled-label');
    if (lbl) lbl.textContent = enabled ? 'מופעל' : 'כבוי';
    // Reflect immediately on start screen
    const section = document.getElementById('player-name-section');
    if (section) section.style.display = enabled ? 'flex' : 'none';
    showAdminToast(enabled ? '👤 שם השחקן מופעל' : '👤 שם השחקן כבוי');
}

async function setLetterAnimation(enabled) {
    await setSetting('letterAnimationEnabled', enabled);
    const lbl = document.getElementById('letter-animation-label');
    if (lbl) lbl.textContent = enabled ? 'מופעל' : 'כבוי';
    showAdminToast(enabled ? '✨ אנימציה מופעלת' : '✨ אנימציה כבויה');
}

async function setShowSilentLetterWords(enabled) {
    await setSetting('showSilentLetterWords', enabled);
    const lbl = document.getElementById('silent-letter-label');
    if (lbl) lbl.textContent = enabled ? 'מופעל' : 'כבוי';
    showAdminToast(enabled ? '🔤 מילים עם אות שקטה כלולות' : '🔤 רק מילים עם הגייה מפורשת');
    if (typeof updateWordFilterLabel === 'function') updateWordFilterLabel();
}

// ===== ENGLISH SETTINGS =====
function updateEnDialectUI(dialect) {
    document.querySelectorAll('[data-endialect]').forEach(btn => {
        btn.classList.toggle('active-preset', btn.dataset.endialect === dialect);
    });
}

async function setEnDialect(dialect) {
    dialect = dialect === 'uk' ? 'uk' : 'us';
    await setSetting('enDialect', dialect);
    updateEnDialectUI(dialect);
    showAdminToast(dialect === 'uk' ? '🗣️ אנגלית בריטית' : '🗣️ אנגלית אמריקאית');
}

async function setEnSpeech(enabled) {
    await setSetting('enSpeech', enabled);
    const lbl = document.getElementById('en-speech-label');
    if (lbl) lbl.textContent = enabled ? 'מופעל' : 'כבוי';
    showAdminToast(enabled ? '🔊 השמעת מילים מופעלת' : '🔊 השמעת מילים כבויה');
    if (enabled) sayAdminWord('en', { word: 'dog' }, (await getSetting('enDialect')) === 'uk' ? 'uk' : 'us');
}

// ===== RECORDED VOICE (both languages) =====
function updateSpeechVoiceUI(voice) {
    document.querySelectorAll('[data-speechvoice]').forEach(btn => {
        btn.classList.toggle('active-preset', btn.dataset.speechvoice === voice);
    });
}

// Saves the choice and says one word in the new voice, in the language the game is set to
async function setSpeechVoice(voice) {
    voice = speechGender(voice);
    await setSetting('speechVoice', voice);
    updateSpeechVoiceUI(voice);
    showAdminToast(voice === 'm' ? '🗣️ קול גברי' : '🗣️ קול נשי');
    if ((await getSetting('language')) === 'en') sayAdminWord('en', { word: 'dog' });
    else sayAdminWord('he', { word: 'כלב' });
}

// ===== HEBREW READ-ALOUD SETTINGS =====
// On unless switched off. The built-in words are recorded; the device voice matters only for added words.
async function updateHeSpeechUI() {
    const toggle = document.getElementById('he-speech-toggle');
    if (!toggle) return;
    const voice = getHebrewVoice();
    const on = (await getSetting('heSpeech')) !== false;
    toggle.checked = on;
    const lbl = document.getElementById('he-speech-label');
    if (lbl) lbl.textContent = on ? 'מופעל' : 'כבוי';
    const status = document.getElementById('he-speech-status');
    if (status) {
        status.textContent = voice
            ? `מילים שהוספתם בעצמכם מוקראות בקול של המכשיר: \u2068${voice.name}\u2069. אפשר גם להקליט כל מילה בקול שלכם, בעריכת המילה. בלשונית "מילים" לוחצים על מילה כדי לשמוע אותה.`
            : 'במכשיר או בדפדפן הזה אין קול בעברית, ולכן מילים שהוספתם בעצמכם יוקראו כאן רק אם תקליטו אותן בקול שלכם (בעריכת המילה). המילים המובנות מוקראות כרגיל.';
    }
}

async function setHeSpeech(enabled) {
    await setSetting('heSpeech', enabled);
    await updateHeSpeechUI();
    showAdminToast(enabled ? '🔊 הקראה בעברית מופעלת' : '🔊 הקראה בעברית כבויה');
}

// Reads a few random words so the teacher can hear the voice before switching it on
let _heSpeechTestRun = 0;
async function testHebrewSpeech() {
    const out = document.getElementById('he-speech-test-words');
    const run = ++_heSpeechTestRun;
    const pool = (await getAllWords()).filter(w => w.active !== false && hebrewText(w));
    const picked = [];
    while (picked.length < 4 && pool.length) picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    if (out) out.textContent = picked.length ? 'מוקרא עכשיו: ' + picked.map(w => w.word).join(' · ') : '';
    const voice = await adminSpeechVoice();
    for (const w of picked) {
        if (run !== _heSpeechTestRun) return;      // the button was pressed again
        await sayWord('he', w, voice);
        await new Promise(resolve => setTimeout(resolve, 1300));
    }
}

if (typeof onHebrewVoicesChanged === 'function') {
    onHebrewVoicesChanged(() => {
        if (!document.querySelector('#screen-admin.active')) return;   // before that the database may not be open yet
        updateHeSpeechUI();
        if (adminWords.length) renderAdminList();
    });
}

// ===== HINT SETTINGS =====
async function setHintEnabled(enabled) {
    await setSetting('hintEnabled', enabled);
    const lbl = document.getElementById('hint-enabled-label');
    if (lbl) lbl.textContent = enabled ? 'מופעל' : 'כבוי';
    const sec = document.getElementById('hint-errors-section');
    if (sec) { sec.style.opacity = enabled ? '1' : '0.4'; sec.style.pointerEvents = enabled ? '' : 'none'; }
    showAdminToast(enabled ? '💡 רמז מופעל' : '💡 רמז כבוי');
}

async function setHintAfterErrors(n) {
    await setSetting('hintAfterErrors', n);
    updateHintPresetsUI(n);
    showAdminToast(`💡 רמז יופיע לאחר ${n} שגיאות`);
}

function updateHintPresetsUI(val) {
    const n = parseInt(val);
    document.querySelectorAll('[data-hint]').forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.hint) === n);
    });
}

// ===== EXPORT API KEYS MODAL =====
let _exportKeysResolve = null;

function resolveExportKeysModal(value) {
    document.getElementById('export-keys-modal').classList.add('hidden');
    if (_exportKeysResolve) { _exportKeysResolve(value); _exportKeysResolve = null; }
}

function askExportKeys(names) {
    return new Promise(resolve => {
        _exportKeysResolve = resolve;
        document.getElementById('export-keys-msg').textContent =
            'נמצאו מפתחות API (' + names + ').\nכיצד לייצא?';
        document.getElementById('export-keys-modal').classList.remove('hidden');
        setTimeout(() => document.getElementById('export-keys-default-btn')?.focus(), 50);
    });
}

// ===== EXPORT / IMPORT =====
async function exportData() {
    try {
        const data = await exportAllData();
        const keyFields = ['pixabayKey', 'unsplashKey', 'pexelsKey'];
        const foundKeys = keyFields.filter(k => data.settings?.[k]);
        if (foundKeys.length > 0) {
            const names = foundKeys.map(k => k.replace('Key', '')).join(', ');
            const choice = await askExportKeys(names);
            if (choice === null) return;                               // ביטול
            if (choice === false) foundKeys.forEach(k => { data.settings[k] = ''; }); // בלי מפתחות
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hebrew-letters-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showAdminToast('הייצוא הושלם בהצלחה');
    } catch (e) { alert('שגיאה בייצוא: ' + e.message); }
}

function triggerImport() { document.getElementById('import-file-input').click(); }
function triggerMerge()  { document.getElementById('merge-file-input').click(); }

// ===== MERGE CONFLICTS MODAL =====
let _mergeConflictsResolve = null;

function resolveMergeConflictsModal(value) {
    document.getElementById('merge-conflicts-modal').classList.add('hidden');
    if (_mergeConflictsResolve) { _mergeConflictsResolve(value); _mergeConflictsResolve = null; }
}

function askMergeConflicts(newCount, conflictWords) {
    return new Promise(resolve => {
        _mergeConflictsResolve = resolve;
        const MAX_SHOW = 8;
        const names = conflictWords.slice(0, MAX_SHOW).map(c => wordDisplayName(c.entry)).join(', ');
        const extra  = conflictWords.length > MAX_SHOW ? ` ועוד ${conflictWords.length - MAX_SHOW} נוספות` : '';
        document.getElementById('merge-summary').textContent =
            newCount > 0 ? `${newCount} מילים חדשות יתווספו.` : 'אין מילים חדשות להוסיף.';
        document.getElementById('merge-conflict-list').textContent =
            `${conflictWords.length} מילים כבר קיימות אצלך: ${names}${extra}`;
        document.getElementById('merge-conflicts-modal').classList.remove('hidden');
        setTimeout(() => document.getElementById('merge-keep-btn')?.focus(), 50);
    });
}

// ===== MERGE =====
async function handleMerge(e) {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    try {
        const data = JSON.parse(await file.text());
        if (!data?.words?.length) { alert('קובץ לא תקין'); return; }

        const existing     = await getAllWords();
        const existingMap  = new Map(existing.map(w => [w.id, w]));
        // A user word is "the same word" by its Hebrew text, or by its English one when it has no Hebrew
        const existingText = new Map(existing.map(w => [wordKey(w), w]));

        const newWords = [], conflictWords = [], defUpdates = [];
        const defRecordings = new Map();      // built-in word id → { heRecording?, enRecordings? } that come with the file
        const isRecording = v => typeof v === 'string' && v.startsWith('data:audio/');

        for (const entry of data.words) {
            if (entry.id?.startsWith('def_')) {
                const local = existingMap.get(entry.id);
                if (local && (entry.wordVersion ?? 1) > (local._defWordVersion ?? 0))
                    defUpdates.push({ entry, local });
                // A recording made for a built-in word is taken when this device has none for that word
                if (local) {
                    const patch = {};
                    if (!local.heRecording && isRecording(entry.heRecording)) patch.heRecording = entry.heRecording;
                    const localEn = local.enRecordings || {};
                    const localTexts = new Set(getEnglishVariants(local).map(v => v.text));
                    const addedEn = Object.entries(entry.enRecordings || {})
                        .filter(([text, rec]) => localTexts.has(text) && !localEn[text] && isRecording(rec));
                    if (addedEn.length) patch.enRecordings = { ...localEn, ...Object.fromEntries(addedEn) };
                    if (Object.keys(patch).length) defRecordings.set(entry.id, patch);
                }
            } else {
                const local = existingText.get(wordKey(entry));
                if (!local) newWords.push(entry);
                else conflictWords.push({ entry, local });
            }
        }

        // If nothing to do
        if (newWords.length === 0 && defUpdates.length === 0 && conflictWords.length === 0 && defRecordings.size === 0) {
            showAdminToast('אין מידע חדש לייבא');
            return;
        }

        // Resolve conflicts if any
        let overwriteConflicts = false;
        if (conflictWords.length > 0) {
            const choice = await askMergeConflicts(newWords.length + defUpdates.length, conflictWords);
            if (choice === null) return;
            overwriteConflicts = choice === 'overwrite';
        }

        // Apply def_ updates (respect _customFields)
        for (const { entry, local } of defUpdates) {
            const { imageDataURL, ...wordMeta } = entry;
            const cf      = local._customFields || [];
            const updated = { ...local, ...(defRecordings.get(local.id) || {}), _defWordVersion: entry.wordVersion ?? 1 };
            defRecordings.delete(local.id);
            if (!cf.includes('word'))           updated.word           = wordMeta.word;
            if (!cf.includes('category'))       updated.category       = wordMeta.category;
            if (!cf.includes('category'))       updated.categoryIcon   = wordMeta.categoryIcon;
            if (!cf.includes('hasSilentLetter')) updated.hasSilentLetter = wordMeta.hasSilentLetter;
            await saveWord(updated);
            if (imageDataURL && !cf.includes('image'))
                await saveImage({ id: local.id, dataURL: imageDataURL });
        }

        // Recordings for built-in words that needed no other update
        const recordingsOnly = defRecordings.size;
        for (const [id, patch] of defRecordings)
            await saveWord({ ...existingMap.get(id), ...patch });

        // Add new user words
        for (const entry of newWords) {
            const { imageDataURL, ...wordMeta } = entry;
            await saveWord(wordMeta);
            if (imageDataURL) await saveImage({ id: wordMeta.id, dataURL: imageDataURL });
        }

        // Overwrite conflicts if chosen (keep local ID)
        if (overwriteConflicts) {
            for (const { entry, local } of conflictWords) {
                const { imageDataURL, ...wordMeta } = entry;
                await saveWord({ ...wordMeta, id: local.id });
                if (imageDataURL) await saveImage({ id: local.id, dataURL: imageDataURL });
            }
        }

        await refreshAdminList();
        const total = defUpdates.length + recordingsOnly + newWords.length + (overwriteConflicts ? conflictWords.length : 0);
        showAdminToast(`המיזוג הושלם — ${total} מילים עודכנו`);
    } catch (err) { alert('שגיאה במיזוג: ' + err.message); }
}

// ===== IMPORT API KEYS MODAL =====
let _importKeysResolve = null;

function resolveImportKeysModal(value) {
    document.getElementById('import-keys-modal').classList.add('hidden');
    if (_importKeysResolve) { _importKeysResolve(value); _importKeysResolve = null; }
}

async function askImportKeys(foundKeys, conflictingKeys) {
    return new Promise(resolve => {
        _importKeysResolve = resolve;
        const infoEl = document.getElementById('import-keys-info');
        const foundNames     = foundKeys.map(k => k.replace('Key', '')).join(', ');
        const conflictNames  = conflictingKeys.map(k => k.replace('Key', '')).join(', ');
        const newKeys        = foundKeys.filter(k => !conflictingKeys.includes(k));
        const newNames       = newKeys.map(k => k.replace('Key', '')).join(', ');
        let info = 'מפתחות בקובץ: ' + foundNames;
        if (conflictingKeys.length > 0) info += '\nמפתחות קיימים שיידרסו: ' + conflictNames;
        if (newKeys.length > 0)         info += '\nמפתחות חדשים שיתווספו: ' + newNames;
        infoEl.style.whiteSpace = 'pre-line';
        infoEl.textContent = info;

        const newBtn  = document.getElementById('import-keys-default-btn');
        const noneBtn = document.querySelector('#import-keys-modal [onclick="resolveImportKeysModal(\'none\')"]');
        const allBtn  = document.querySelector('#import-keys-modal [onclick="resolveImportKeysModal(\'all\')"]');

        // Reset styles
        [newBtn, noneBtn, allBtn].forEach(b => {
            if (!b) return;
            b.className = 'btn-cancel-modal';
            b.style.background = '';
            b.style.color = '';
            b.style.display = '';
        });

        // Pick default button
        const primaryBtn = newKeys.length > 0 ? newBtn : noneBtn;
        if (newKeys.length === 0 && newBtn) newBtn.style.display = 'none';
        if (primaryBtn) {
            primaryBtn.className = 'btn-save';
            primaryBtn.style.background = '#1565C0';
            primaryBtn.style.color = 'white';
        }

        document.getElementById('import-keys-modal').classList.remove('hidden');
        setTimeout(() => primaryBtn?.focus(), 50);
    });
}

async function handleImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    if (!confirm('יבוא זה יחליף את כל המילים וההגדרות הקיימות. להמשיך?')) return;
    try {
        const data = JSON.parse(await file.text());
        const keyFields   = ['pixabayKey', 'unsplashKey', 'pexelsKey'];
        const foundKeys   = keyFields.filter(k => data.settings?.[k]);
        if (foundKeys.length > 0) {
            // Check which keys already exist locally
            const conflictingKeys = [];
            for (const k of foundKeys) {
                const existing = await getSetting(k);
                if (existing) conflictingKeys.push(k);
            }
            const choice = await askImportKeys(foundKeys, conflictingKeys);
            if (choice === null) return;                          // ביטול
            if (choice === 'none') {
                // Remove all API keys from import data so importAllData won't touch them
                keyFields.forEach(k => { if (data.settings) delete data.settings[k]; });
            } else if (choice === 'new') {
                // Remove only conflicting keys — new keys will still be imported
                conflictingKeys.forEach(k => { if (data.settings) delete data.settings[k]; });
            }
            // 'all' → import as-is
        }
        await importAllData(data);
        await refreshAdminList();
        await loadSettings();
        showAdminToast(`יובאו ${data.words.length} מילים בהצלחה`);
    } catch (err) { alert('שגיאה בייבוא: ' + err.message); }
}

// ===== TOAST =====
function showAdminToast(msg) {
    const t = document.getElementById('admin-toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}
