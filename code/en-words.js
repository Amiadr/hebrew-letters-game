// Hebrew Letters Game — English mode
// The same pictures are reused: every word may carry one or more English words,
// each with a difficulty level (and optionally a dialect).
//
// Levels (phonics transparency):
//   1 — CVC words: every letter is one sound, short vowel (cat, dog, sun)
//   2 — consonant digraphs / blends / double consonants, still short vowels (fish, frog, bell)
//   3 — long vowels, vowel teams, silent letters, multi-syllable (cake, tree, knife, elephant)
//
// A picture can have several words at different levels (box → crate): the game picks the
// highest-level word that does not exceed the level chosen in the settings.
// Format: id → [[text, level, dialect?], ...]   dialect: 'us' | 'uk' | omitted (both)

const EN_DEFAULT_WORDS = {
    def_01: [['dog', 1]],                              // כלב
    def_02: [['cat', 1]],                              // חתול
    def_03: [['bird', 3]],                             // ציפור
    def_04: [['fish', 2]],                             // דג
    def_05: [['elephant', 3]],                         // פיל
    def_06: [['rabbit', 3]],                           // ארנב
    def_07: [['horse', 3]],                            // סוס
    def_08: [['cow', 3]],                              // פרה
    def_09: [['sheep', 3]],                            // כבש
    def_10: [['snake', 3]],                            // נחש
    def_11: [['book', 3]],                             // ספר
    def_12: [['chair', 3]],                            // כיסא
    def_13: [['table', 3]],                            // שולחן
    def_14: [['house', 3]],                            // בית
    def_15: [['cup', 1]],                              // כוס
    def_16: [['bed', 1]],                              // מיטה
    def_17: [['lamp', 2]],                             // מנורה
    def_18: [['clock', 2]],                            // שעון
    def_19: [['bag', 1], ['backpack', 3]],             // תיק
    def_20: [['door', 3]],                             // דלת
    def_21: [['sun', 1]],                              // שמש
    def_22: [['moon', 3]],                             // ירח
    def_23: [['star', 3]],                             // כוכב
    def_24: [['tree', 3]],                             // עץ
    def_25: [['flower', 3]],                           // פרח
    def_26: [['clouds', 3]],                           // עננים
    def_27: [['mountain', 3]],                         // הר
    def_28: [['sea', 3]],                              // ים
    def_29: [['rain', 3]],                             // גשם
    def_30: [['fire', 3]],                             // אש
    def_31: [['apple', 3]],                            // תפוח
    def_32: [['banana', 3]],                           // בננה
    def_33: [['bread', 3]],                            // לחם
    def_34: [['cake', 3]],                             // עוגה
    def_35: [['carrot', 3]],                           // גזר
    def_36: [['egg', 2]],                              // ביצה
    def_37: [],                                        // גלידה
    def_38: [['strawberry', 3]],                       // תות
    def_39: [['grapes', 3]],                           // ענבים
    def_40: [['watermelon', 3]],                       // אבטיח
    def_41: [['hand', 2]],                             // יד
    def_42: [['foot', 3]],                             // רגל
    def_43: [['eye', 3]],                              // עין
    def_44: [['nose', 3]],                             // אף
    def_45: [['mouth', 3]],                            // פה
    def_46: [['head', 3]],                             // ראש
    def_47: [['ear', 3]],                              // אוזן
    def_48: [['tooth', 3]],                            // שן
    def_49: [['heart', 3]],                            // לב
    def_50: [['finger', 3]],                           // אצבע
    def_51: [['turtle', 3]],                           // צב
    def_52: [['butterfly', 3]],                        // פרפר
    def_53: [['mouse', 3]],                            // עכבר
    def_54: [['bear', 3]],                             // דב
    def_55: [['camel', 3]],                            // גמל
    def_56: [['frog', 2]],                             // צפרדע
    def_57: [['milk', 2]],                             // חלב
    def_58: [['honey', 3]],                            // דבש
    def_59: [['onion', 3]],                            // בצל
    def_60: [['fork', 3]],                             // מזלג
    def_61: [['plate', 3]],                            // צלחת
    def_62: [['tap', 1, 'uk'], ['faucet', 3, 'us']],   // ברז
    def_63: [['comb', 3]],                             // מסרק
    def_64: [['brush', 2]],                            // מברשת
    def_65: [['rainbow', 3]],                          // קשת
    def_66: [['bridge', 3]],                           // גשר
    def_67: [['train', 3]],                            // רכבת
    def_68: [['shoe', 3]],                             // נעל
    def_69: [['sock', 2]],                             // גרב
    def_70: [['monkey', 3]],                           // קוף
    def_71: [['crocodile', 3]],                        // תנין
    def_72: [['pizza', 3]],                            // פיצה
    def_73: [['rice', 3]],                             // אורז
    def_74: [['melon', 3]],                            // מלון
    def_75: [['cookie', 3, 'us'], ['biscuit', 3, 'uk']], // עוגיה
    def_76: [['lemon', 3]],                            // לימון
    def_77: [['lollipop', 3]],                         // סוכריה
    def_78: [['window', 3]],                           // חלון
    def_79: [['knife', 3]],                            // סכין
    def_80: [['pot', 1]],                              // סיר
    def_81: [['doll', 2]],                             // בובה
    def_82: [['guitar', 3]],                           // גיטרה
    def_83: [['car', 3]],                              // מכונית
    def_84: [['plane', 3]],                            // מטוס
    def_85: [['hat', 1]],                              // כובע
    def_86: [['dress', 2]],                            // שמלה
    def_87: [['leaf', 3]],                             // עלה
    def_88: [['button', 3]],                           // כפתור
    def_89: [['wolf', 3]],                             // זאב
    def_90: [['ruler', 3]],                            // סרגל
    def_91: [['balloon', 3]],                          // בלון
    def_92: [['leopard', 3]],                          // נמר
    def_93: [['fox', 1]],                              // שועל
    def_94: [['pencil', 3]],                           // עפרון
    def_95: [['flag', 2]],                             // דגל
    def_96: [['boat', 3]],                             // סירה
    def_97: [['box', 1], ['crate', 3]],                // ארגז
    def_98: [['rock', 2]],                             // אבן
    def_99: [['salad', 3]],                            // סלט
    def_100: [['ball', 2]],                            // כדור
    def_103: [['pear', 3]],                            // אגס
    def_104: [['donkey', 3]],                          // חמור
    def_105: [['shelf', 2]],                           // מדף
    def_106: [['pig', 1]],                             // חזיר
    def_107: [['hen', 1], ['chicken', 3]],             // תרנגולת
    def_108: [['bus', 1]],                             // אוטובוס
    def_109: [['pen', 1]],                             // עט
    def_110: [['map', 1]],                             // מפה
    def_111: [['jam', 1]],                             // ריבה
    def_112: [['net', 1]],                             // רשת
    def_113: [['nut', 1], ['walnut', 3]],              // אגוז
    def_114: [['bat', 1]],                             // עטלף
    def_115: [['pan', 1]],                             // מחבת
    def_116: [['fan', 1]],                             // מאוורר
    def_117: [['jug', 1]],                             // קנקן
    def_118: [['bug', 1], ['beetle', 3]],              // חיפושית
    def_119: [['bin', 1]],                             // פח
    def_120: [['rug', 1]],                             // שטיח
    def_121: [['can', 1]],                             // פחית
    def_122: [['top', 1]],                             // סביבון
    def_123: [['tub', 1], ['bathtub', 3]],             // אמבטיה
    def_124: [['duck', 2]],                            // ברווז
    def_125: [['bell', 2]],                            // פעמון
    def_126: [['ring', 2]],                            // טבעת
    def_127: [['drum', 2]],                            // תוף
    def_128: [['tent', 2]],                            // אוהל
    def_129: [['nest', 2]],                            // קן
    def_130: [['truck', 2]],                           // משאית
    def_131: [['crab', 2]],                            // סרטן
    def_132: [['ant', 2]],                             // נמלה
};

const EN_ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');

// Letters that look alike or sound alike — never offered as distractors for each other
const EN_CONFUSABLE_MAP = {
    b: ['d','p','q'], d: ['b','p','q'], p: ['q','b','d'], q: ['p','b','d','g'],
    m: ['n','w'], n: ['m','u','h'], u: ['n','v'], v: ['u','w','y'], w: ['m','v'],
    i: ['l','j','y'], l: ['i','t'], j: ['i','g'], t: ['l','f'], f: ['t','v'],
    c: ['o','e','k','s','q'], k: ['c','q','x'], s: ['z','c'], z: ['s'], x: ['k','s'],
    o: ['c','a','e','u'], e: ['c','a','o','i'], a: ['o','e','u'], g: ['q','j'], h: ['n'], y: ['v','i']
};

const EN_CATEGORY_NAMES = {
    'בעלי חיים': 'Animals', 'חפצים': 'Things', 'טבע': 'Nature',
    'אוכל': 'Food', 'גוף': 'Body', 'אחר': 'Other'
};

const EN_LEVEL_LABELS = {
    1: 'רמה 1 — מילים שקופות (cat, dog, sun)',
    2: 'רמה 2 — צירופי עיצורים (fish, frog, bell)',
    3: 'רמה 3 — כל המילים (cake, tree, elephant)'
};

function _cleanEnglish(text) {
    return String(text || '').toLowerCase().replace(/[^a-z]/g, '');
}

// All English variants of a word: the user's own (word.enWords) override the built-in map.
// Returns [{ text, level, dialect }]
function getEnglishVariants(word) {
    if (!word) return [];
    if (Array.isArray(word.enWords)) {
        return word.enWords
            .map(v => ({ text: _cleanEnglish(v.text), level: Number(v.level) || 1, dialect: v.dialect || null }))
            .filter(v => v.text);
    }
    return (EN_DEFAULT_WORDS[word.id] || []).map(v => ({ text: v[0], level: v[1], dialect: v[2] || null }));
}

// The word expected at this level: highest level that does not exceed maxLevel, in the chosen dialect.
function pickEnglish(word, maxLevel, dialect) {
    const fits = getEnglishVariants(word)
        .filter(v => (!v.dialect || v.dialect === dialect) && v.level <= maxLevel);
    if (fits.length === 0) return null;
    return fits.reduce((best, v) => (v.level > best.level ? v : best));
}

// Rough level suggestion for a word typed in the admin form (a hint only)
function suggestEnglishLevel(text) {
    const w = _cleanEnglish(text);
    if (!w) return null;
    if (/^[bcdfghjklmnpqrstvwxyz]?[aeiou][bcdfghjklmnpstvxz]$/.test(w)) return 1;
    const vowels = (w.match(/[aeiou]/g) || []).length;
    const irregular = /[aeiou]{2}|[aeiou]r|e$|y$|^kn|^wr|mb$|gh|[aeiou][^aeiou]+[aeiou]/.test(w);
    if (vowels === 1 && !irregular && w.length <= 6) return 2;
    return 3;
}

// ===== SPEECH =====
function speakEnglish(text, dialect) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
        if (typeof stopWordAudio === 'function') stopWordAudio();
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = dialect === 'uk' ? 'en-GB' : 'en-US';
        u.rate = 0.8;
        window.speechSynthesis.speak(u);
    } catch (e) { /* speech is a nice-to-have */ }
}
