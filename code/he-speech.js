// ===== HEBREW READ-ALOUD =====
// Unvocalised Hebrew is ambiguous for a speech engine (ספר, מלון, חלב…), and a child who is only
// learning the words must not hear a wrong reading. So every built-in word has a vocalised form
// that is sent to the engine instead of the plain spelling.
//
// Keyed by the word exactly as it is written in the game. Vowel letters (ו, י) of the game
// spelling are kept inside the vocalised form, so an engine that ignores the vowel marks still
// gets the same spelling. The only exceptions are the doubled consonantal ו of מאוורר and ברווז.
const HE_NIQQUD = {
    // בעלי חיים
    'כלב': 'כֶּלֶב', 'חתול': 'חָתוּל', 'ציפור': 'צִיפּוֹר', 'דג': 'דָּג', 'פיל': 'פִּיל',
    'ארנב': 'אַרְנָב', 'סוס': 'סוּס', 'פרה': 'פָּרָה', 'כבש': 'כֶּבֶשׂ', 'נחש': 'נָחָשׁ',
    'צב': 'צָב', 'פרפר': 'פַּרְפַּר', 'עכבר': 'עַכְבָּר', 'דב': 'דֹּב', 'גמל': 'גָּמָל',
    'צפרדע': 'צְפַרְדֵּעַ', 'קוף': 'קוֹף', 'תנין': 'תַּנִּין', 'זאב': 'זְאֵב', 'נמר': 'נָמֵר',
    'שועל': 'שׁוּעָל', 'חמור': 'חֲמוֹר', 'חזיר': 'חֲזִיר', 'תרנגולת': 'תַּרְנְגוֹלֶת', 'עטלף': 'עֲטַלֵּף',
    'חיפושית': 'חִיפּוּשִׁית', 'ברווז': 'בַּרְוָז', 'סרטן': 'סַרְטָן', 'נמלה': 'נְמָלָה',

    // חפצים
    'ספר': 'סֵפֶר', 'כיסא': 'כִּיסֵּא', 'שולחן': 'שׁוּלְחָן', 'בית': 'בַּיִת', 'כוס': 'כּוֹס',
    'מיטה': 'מִיטָּה', 'מנורה': 'מְנוֹרָה', 'שעון': 'שָׁעוֹן', 'תיק': 'תִּיק', 'דלת': 'דֶּלֶת',
    'מזלג': 'מַזְלֵג', 'צלחת': 'צַלַּחַת', 'ברז': 'בֶּרֶז', 'מסרק': 'מַסְרֵק', 'מברשת': 'מִבְרֶשֶׁת',
    'קשת': 'קֶשֶׁת', 'גשר': 'גֶּשֶׁר', 'רכבת': 'רַכֶּבֶת', 'נעל': 'נַעַל', 'גרב': 'גֶּרֶב',
    'חלון': 'חַלּוֹן', 'סכין': 'סַכִּין', 'סיר': 'סִיר', 'בובה': 'בּוּבָּה', 'גיטרה': 'גִּיטָרָה',
    'מכונית': 'מְכוֹנִית', 'מטוס': 'מָטוֹס', 'כובע': 'כּוֹבַע', 'שמלה': 'שִׂמְלָה', 'כפתור': 'כַּפְתּוֹר',
    'סרגל': 'סַרְגֵּל', 'בלון': 'בָּלוֹן', 'עפרון': 'עִפָּרוֹן', 'דגל': 'דֶּגֶל', 'סירה': 'סִירָה',
    'ארגז': 'אַרְגָּז', 'כדור': 'כַּדּוּר', 'מדף': 'מַדָּף', 'אוטובוס': 'אוֹטוֹבּוּס', 'עט': 'עֵט',
    'מפה': 'מַפָּה', 'רשת': 'רֶשֶׁת', 'מחבת': 'מַחֲבַת', 'מאוורר': 'מְאַוְרֵר', 'קנקן': 'קַנְקַן',
    'פח': 'פַּח', 'שטיח': 'שָׁטִיחַ', 'פחית': 'פַּחִית', 'סביבון': 'סְבִיבוֹן', 'אמבטיה': 'אַמְבַּטְיָה',
    'פעמון': 'פַּעֲמוֹן', 'טבעת': 'טַבַּעַת', 'תוף': 'תּוֹף', 'אוהל': 'אוֹהֶל', 'משאית': 'מַשָּׂאִית',

    // טבע
    'שמש': 'שֶׁמֶשׁ', 'ירח': 'יָרֵחַ', 'כוכב': 'כּוֹכָב', 'עץ': 'עֵץ', 'פרח': 'פֶּרַח',
    'עננים': 'עֲנָנִים', 'הר': 'הַר', 'ים': 'יָם', 'גשם': 'גֶּשֶׁם', 'אש': 'אֵשׁ',
    'עלה': 'עָלֶה', 'אבן': 'אֶבֶן', 'קן': 'קֵן',

    // אוכל
    'תפוח': 'תַּפּוּחַ', 'בננה': 'בָּנָנָה', 'לחם': 'לֶחֶם', 'עוגה': 'עוּגָה', 'גזר': 'גֶּזֶר',
    'ביצה': 'בֵּיצָה', 'גלידה': 'גְּלִידָה', 'תות': 'תּוּת', 'ענבים': 'עֲנָבִים', 'אבטיח': 'אֲבַטִּיחַ',
    'חלב': 'חָלָב', 'דבש': 'דְּבַשׁ', 'בצל': 'בָּצָל', 'פיצה': 'פִּיצָה', 'אורז': 'אוֹרֶז',
    'מלון': 'מֶלוֹן', 'עוגיה': 'עוּגִיָּה', 'לימון': 'לִימוֹן', 'סוכריה': 'סוּכָּרִיָּה', 'סלט': 'סָלָט',
    'אגס': 'אַגָּס', 'ריבה': 'רִיבָּה', 'אגוז': 'אֱגוֹז',

    // גוף
    'יד': 'יָד', 'רגל': 'רֶגֶל', 'עין': 'עַיִן', 'אף': 'אַף', 'פה': 'פֶּה',
    'ראש': 'רֹאשׁ', 'אוזן': 'אוֹזֶן', 'שן': 'שֵׁן', 'לב': 'לֵב', 'אצבע': 'אֶצְבַּע'
};

function stripNiqqud(text) {
    return String(text || '').replace(/[֑-ׇ]/g, '');
}

// The text sent to the speech engine for a word:
// the user's own text (word.heSpeech) > the built-in vocalised form > the plain word.
function getHebrewSpeechText(word) {
    if (!word) return '';
    const own = String(word.heSpeech || '').trim();
    if (own) return own;
    const plain = word.heWord || word.word || '';
    return HE_NIQQUD[plain] || plain;
}

// ===== VOICE =====
// English has a voice in every browser; Hebrew depends on the device. Without a real Hebrew voice
// the engine would read Hebrew letters with a foreign voice (or stay silent), so nothing is spoken
// unless a Hebrew voice is actually present.
function getHebrewVoice() {
    if (!('speechSynthesis' in window)) return null;
    let all = [];
    try { all = window.speechSynthesis.getVoices() || []; } catch (e) { return null; }
    const he = all.filter(v => /^(he|iw)([-_]|$)/i.test(v.lang || ''));
    if (he.length === 0) return null;
    const score = v => (/natural|neural|enhanced|premium/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
    return he.reduce((best, v) => (score(v) > score(best) ? v : best));
}

// Voices load asynchronously in most browsers; callers re-check when the list arrives.
const _heVoiceListeners = [];
function onHebrewVoicesChanged(callback) { _heVoiceListeners.push(callback); }
if ('speechSynthesis' in window) {
    try {
        window.speechSynthesis.getVoices();   // triggers loading
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            _heVoiceListeners.forEach(cb => { try { cb(); } catch (e) { /* ignore */ } });
        });
    } catch (e) { /* speech is a nice-to-have */ }
}

// Vowel marks that modern Hebrew does not pronounce are removed before the text reaches the engine.
// Measured on the Windows voice (Microsoft Asaf): a dagesh in any letter other than ב כ פ makes it
// double the consonant ("d-degel", "g-gamal"), and a hataf-segol is read as "a" (אֱגוֹז → "agoz").
// Both changes leave the pronunciation of a correct engine untouched:
//   - dagesh is kept only in ב כ פ (where it changes the sound) and in ו (shuruk)
//   - hataf-segol → segol, hataf-patah → patah
function simplifyNiqqudForSpeech(text) {
    return String(text || '').normalize('NFC')
        .replace(/([א-ת])([֑-ׇ]*)/g, (m, letter, marks) =>
            letter + ('בכפו'.includes(letter) ? marks : marks.replace(/ּ/g, '')))
        .replace(/ֱ/g, 'ֶ')
        .replace(/ֲ/g, 'ַ');
}

// Speaks Hebrew text. Returns false (and stays silent) when the device has no Hebrew voice.
// opts.queue — add after whatever is being spoken instead of interrupting it.
function speakHebrew(text, opts) {
    const voice = getHebrewVoice();
    if (!voice || !text) return false;
    try {
        if (!(opts && opts.queue)) {
            if (typeof stopWordAudio === 'function') stopWordAudio();
            window.speechSynthesis.cancel();
        }
        const u = new SpeechSynthesisUtterance(simplifyNiqqudForSpeech(text));
        u.voice = voice;
        u.lang  = String(voice.lang || 'he-IL').replace('_', '-');
        u.rate  = 0.8;
        window.speechSynthesis.speak(u);
        return true;
    } catch (e) { return false; }
}
