# Generates candidate recordings for every word with Azure AI Speech (prebuilt neural voices).
# The candidates land in tools/audio/work/ and are reviewed by ear in tools/audio/review.html.
#
#   python tools\audio\generate.py                  all words, both languages (skips files that already exist)
#   python tools\audio\generate.py --only def_133,def_134     only these words (new words)
#   python tools\audio\generate.py --lang he        one language
#   python tools\audio\generate.py --force          regenerate files that already exist
#   python tools\audio\generate.py --dry-run        print the plan, no network
#   python tools\audio\generate.py --manifest-only  rebuild work/manifest.json from the files on disk, no network
#
# Needs SPEECH_KEY and SPEECH_REGION in the environment. The key is never printed or written to disk.
import argparse, concurrent.futures, datetime, io, json, os, re, sys, threading, time, urllib.error, urllib.request
from xml.sax.saxutils import escape

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
WORK = os.path.join(HERE, 'work')
FORMAT = 'audio-24khz-48kbitrate-mono-mp3'

# key (used in file names), Azure voice, xml:lang, name on the review page, gender
VOICES = {
    'he': [('hila', 'he-IL-HilaNeural', 'he-IL', 'הילה', 'f'),
           ('avri', 'he-IL-AvriNeural', 'he-IL', 'אברי', 'm')],
    'en': [('ava',    'en-US-AvaNeural',    'en-US', 'Ava',    'f'),
           ('jenny',  'en-US-JennyNeural',  'en-US', 'Jenny',  'f'),
           ('andrew', 'en-US-AndrewNeural', 'en-US', 'Andrew', 'm'),
           ('brian',  'en-US-BrianNeural',  'en-US', 'Brian',  'm'),
           ('guy',    'en-US-GuyNeural',    'en-US', 'Guy',    'm')],
}
# Second-round attempts for words that still have no good recording (other spellings, a full stop,
# a slower pace, phonetic transcription). Listed in attempts.json and generated only with --extra:
#   {lang: {word key: [{key, label, say, voices?, ipa?, rate?}]}}
# The word key is the word id in Hebrew ("def_25") and "id:word" in English ("def_14:house").
# (Tried and dropped on 2026-12-01: the English multilingual voices reading Hebrew. They sounded wrong.)
ATTEMPTS = os.path.join(HERE, 'attempts.json')
# Hebrew is sent twice: vocalized (from HE_NIQQUD in code/he-speech.js) and as the plain game spelling
HE_TEXTS = [('niqqud', 'עם ניקוד'), ('plain', 'בלי ניקוד')]


class Stop(Exception):
    pass


def env(name):
    """Environment variable; falls back to the per-user value in the registry,
    so a terminal that was opened before `setx` still works."""
    value = os.environ.get(name)
    if not value and os.name == 'nt':
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, 'Environment') as key:
                value = winreg.QueryValueEx(key, name)[0]
        except OSError:
            value = None
    return (value or '').strip()


def read(rel, encoding='utf-8'):
    return io.open(os.path.join(ROOT, rel), encoding=encoding).read()


def write_bytes(path, data):
    """The project lives in a synced cloud folder, where a write can fail for a moment."""
    for attempt in range(5):
        try:
            with io.open(path, 'wb') as f:
                f.write(data)
            return
        except OSError:
            if attempt == 4:
                raise
            time.sleep(0.5 * (attempt + 1))


def load_words():
    src = read('code/default-data.js', 'utf-8-sig')
    data = json.loads(src[src.index('{'):src.rindex('}') + 1])
    hebrew = [(w['id'], w['word']) for w in data['words']]

    js = read('code/he-speech.js')
    body = js[js.index('const HE_NIQQUD'):]
    niqqud = dict(re.findall(r"'([^']+)':\s*'([^']+)'", body[:body.index('};')]))

    js = read('code/en-words.js')
    body = js[js.index('const EN_DEFAULT_WORDS'):]
    english = {}
    for wid, variants in re.findall(r"^\s*(def_\d+):\s*(\[\[.*?\]\]|\[\])\s*,", body[:body.index('};')], re.M):
        english[wid] = json.loads(variants.replace("'", '"'))
    return hebrew, niqqud, english


def attempt_clips(lang, attempts, stem):
    clips = []
    for a in attempts:
        for vkey, voice, xml_lang, _, _ in VOICES[lang]:
            if a.get('voices') and vkey not in a['voices']:
                continue
            clips.append(dict(voice=vkey, text=a['key'], label=a['label'], say=a['say'], azure=voice, xmlLang=xml_lang,
                              extra=True, ipa=a.get('ipa', ''), rate=a.get('rate', ''), prefix=a.get('prefix', ''),
                              suffix=a.get('suffix', ''), keep=a.get('keep', ''), after=a.get('after', ''),
                              range=a.get('range', ''), hidden=a.get('hidden') is True or vkey in (a.get('hidden') or []), ssml=a.get('ssml', ''),
                              file=f'{stem}.{vkey}_{a["key"]}.mp3'))
    return clips


def plan():
    hebrew, niqqud, english = load_words()
    attempts = json.load(io.open(ATTEMPTS, encoding='utf-8')) if os.path.exists(ATTEMPTS) else {}
    he, en, warnings = [], [], []
    for wid, word in hebrew:
        vocalized = niqqud.get(word)
        if not vocalized:
            warnings.append(f'{wid} {word}: no vocalized form in HE_NIQQUD, only the plain spelling is generated')
        clips = []
        for vkey, voice, xml_lang, _, _ in VOICES['he']:
            for tkey, _ in HE_TEXTS:
                text = vocalized if tkey == 'niqqud' else word
                if text:
                    clips.append(dict(voice=vkey, text=tkey, say=text, azure=voice, xmlLang=xml_lang, extra=False,
                                      file=f'he/{wid}.{vkey}_{tkey}.mp3'))
        clips += attempt_clips('he', attempts.get('he', {}).get(wid, []), f'he/{wid}')
        he.append(dict(id=wid, word=word, niqqud=vocalized or '', clips=clips))
        for variant in english.get(wid, []):
            text, level = variant[0], variant[1]
            slug = re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')
            en.append(dict(id=wid, word=text, hebrew=word, level=level, dialect=variant[2] if len(variant) > 2 else '',
                           clips=[dict(voice=vkey, say=text, azure=voice, xmlLang=xml_lang, extra=False,
                                       file=f'en/{wid}.{slug}.{vkey}.mp3')
                                  for vkey, voice, xml_lang, _, _ in VOICES['en']]
                                 + attempt_clips('en', attempts.get('en', {}).get(f'{wid}:{text}', []), f'en/{wid}.{slug}')))
        if wid not in english:
            warnings.append(f'{wid} {word}: no English word in code/en-words.js')
    return dict(he=he, en=en), warnings


def http(url, key, data=None, headers=None):
    req = urllib.request.Request(url, data=data, method='POST' if data else 'GET',
                                 headers={'Ocp-Apim-Subscription-Key': key, 'User-Agent': 'letters-game-audio', **(headers or {})})
    return urllib.request.urlopen(req, timeout=60).read()


def check_voices(region, key):
    """Asks the service which voices exist: drops voices it does not know, reports who can speak Hebrew."""
    try:
        voices = json.loads(http(f'https://{region}.tts.speech.microsoft.com/cognitiveservices/voices/list', key))
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            raise Stop(f'HTTP {e.code}: the key was rejected. Check that SPEECH_KEY is KEY 1 of the Speech resource '
                       f'and that SPEECH_REGION ("{region}") is the region of that resource.')
        print(f'Could not read the voice list (HTTP {e.code}); continuing without checking voice names.')
        return None
    except OSError as e:
        print(f'Could not read the voice list ({e}); continuing without checking voice names.')
        return None
    write_bytes(os.path.join(WORK, 'voices.json'), json.dumps(voices, ensure_ascii=False, indent=1).encode('utf-8'))
    names = {v['ShortName'] for v in voices}
    hebrew = sorted(v['ShortName'] for v in voices
                    if v.get('Locale') == 'he-IL' or 'he-IL' in (v.get('SecondaryLocaleList') or []))
    native = [n for n in hebrew if n.startswith('he-IL')]
    print(f'Voice list: {len(voices)} voices. Hebrew voices: {", ".join(native)}. '
          f'Another {len(hebrew) - len(native)} multilingual voices list Hebrew (full list in work/voices.json).')
    return names


def synthesize(region, key, clip):
    inner = escape(clip['say'])
    if clip.get('ipa'):       # phonetic transcription; the text inside is what is read if the tag is not supported
        inner = f"<phoneme alphabet='ipa' ph='{escape(clip['ipa'], {chr(39): '&apos;'})}'>{inner}</phoneme>"
    if clip.get('prefix'):    # the word inside a sentence: "prefix, pause, word". The part before the pause is cut off later
        inner = f"{escape(clip['prefix'])} <break time='700ms'/> {inner}"
    if clip.get('suffix'):    # "word, pause, continuation": the part after the pause is cut off later
        inner = f"{inner} <break time='700ms'/> {escape(clip['suffix'])}"
    if clip.get('after'):     # punctuation after a phonetic transcription (it shapes the intonation)
        inner += escape(clip['after'])
    if clip.get('ssml'):      # ready-made markup from attempts.json (for example a different pitch for each syllable)
        inner = clip['ssml']
    prosody = ''.join(f" {k}='{clip[k]}'" for k in ('rate', 'range') if clip.get(k))
    if prosody:
        inner = f"<prosody{prosody}>{inner}</prosody>"
    xmlns = " xmlns='http://www.w3.org/2001/10/synthesis'" if inner != escape(clip['say']) else ''
    ssml = (f"<speak version='1.0'{xmlns} xml:lang='{clip['xmlLang']}'>"
            f"<voice name='{clip['azure']}'>{inner}</voice></speak>").encode('utf-8')
    for attempt in range(6):
        try:
            audio = http(f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1', key, ssml,
                         {'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': FORMAT})
            if len(audio) < 500:
                raise RuntimeError(f'suspiciously small answer ({len(audio)} bytes)')
            return audio
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                raise Stop(f'HTTP {e.code}: the key was rejected.')
            if e.code in (429, 502, 503) and attempt < 5:
                time.sleep(min(int(e.headers.get('Retry-After') or 0) or 3 * (attempt + 1), 60))
                continue
            raise RuntimeError(f'HTTP {e.code} {e.read()[:200].decode("utf-8", "replace")}')
        except OSError as e:
            if attempt < 5:
                time.sleep(3 * (attempt + 1))
                continue
            raise RuntimeError(str(e))


def write_manifest(words):
    out = dict(format=FORMAT, generated=datetime.datetime.now().isoformat(timespec='seconds'),
               voices={lang: [dict(key=k, azure=a, name=n, gender=g) for k, a, _, n, g in VOICES[lang]] for lang in VOICES},
               heTexts=[dict(key=k, name=n) for k, n in HE_TEXTS], words={})
    count = size = 0
    for lang in ('he', 'en'):
        out['words'][lang] = []
        for word in words[lang]:
            clips = []
            for clip in word['clips']:
                path = os.path.join(WORK, clip['file'])
                if os.path.exists(path):
                    clips.append({k: clip[k] for k in ('voice', 'text', 'label', 'say', 'prefix', 'suffix', 'keep', 'hidden', 'file') if clip.get(k)})
                    count += 1
                    size += os.path.getsize(path)
            out['words'][lang].append({**{k: v for k, v in word.items() if k != 'clips'}, 'clips': clips})
    write_bytes(os.path.join(WORK, 'manifest.json'), json.dumps(out, ensure_ascii=False, indent=1).encode('utf-8'))
    return count, size


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--manifest-only', action='store_true')
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--extra', action='store_true', help='generate only the second-round attempts listed in attempts.json')
    ap.add_argument('--lang', choices=['he', 'en'])
    ap.add_argument('--only', default='', help='comma separated word ids, e.g. def_133,def_134')
    ap.add_argument('--workers', type=int, default=4)
    args = ap.parse_args()

    words, warnings = plan()
    for w in warnings:
        print('NOTE:', w)
    only = {x.strip() for x in args.only.split(',') if x.strip()}
    unknown = only - {w['id'] for w in words['he']}
    if unknown:
        raise SystemExit(f'STOPPED: unknown word ids: {", ".join(sorted(unknown))}')
    todo = [clip for lang in ('he', 'en') if args.lang in (None, lang)
            for word in words[lang] if not only or word['id'] in only
            for clip in word['clips'] if clip['extra'] == args.extra]
    print(f'Words: {len(words["he"])} Hebrew, {len(words["en"])} English. Recordings in this run: {len(todo)}, '
          f'{sum(len(c["say"]) for c in todo)} characters.')

    if args.dry_run:
        for clip in (todo if len(todo) <= 12 else todo[:6] + todo[-6:]):
            print('  ', clip['file'], '|', clip['azure'], '|', clip['say'])
        return
    for lang in ('he', 'en'):
        os.makedirs(os.path.join(WORK, lang), exist_ok=True)
    if args.manifest_only:
        count, size = write_manifest(words)
        print(f'Manifest written: {count} recordings on disk, {size // 1024} KB.')
        return

    key, region = env('SPEECH_KEY'), env('SPEECH_REGION').lower().replace(' ', '')
    if not key or not region:
        missing = ' and '.join(n for n, v in (('SPEECH_KEY', key), ('SPEECH_REGION', region)) if not v)
        raise SystemExit(f'STOPPED: {missing} not set. Nothing was sent.')
    try:
        known = check_voices(region, key)
    except Stop as e:
        raise SystemExit(f'STOPPED: {e} Nothing was generated.')
    if known is not None:
        for name in sorted({c['azure'] for c in todo} - known):
            print(f'NOTE: the service does not list the voice {name}; its recordings are skipped.')
        todo = [c for c in todo if c['azure'] in known]
    if not args.force:
        existing = sum(1 for c in todo if os.path.exists(os.path.join(WORK, c['file'])))
        todo = [c for c in todo if not os.path.exists(os.path.join(WORK, c['file']))]
        if existing:
            print(f'{existing} recordings already exist and are kept (use --force to regenerate).')
    print(f'Generating {len(todo)} recordings...', flush=True)

    stop, failed, done, lock = threading.Event(), [], [0], threading.Lock()

    def work(clip):
        if stop.is_set():
            return
        try:
            audio = synthesize(region, key, clip)
            write_bytes(os.path.join(WORK, clip['file']), audio)
        except Stop as e:
            if not stop.is_set():
                stop.set()
                print(f'STOPPED: {e}', flush=True)
            return
        except (RuntimeError, OSError) as e:
            with lock:
                failed.append(clip['file'])
            print(f'  FAIL {clip["file"]}: {e}', flush=True)
            return
        with lock:
            done[0] += 1
            if done[0] % 50 == 0 or done[0] == len(todo):
                print(f'  {done[0]}/{len(todo)}', flush=True)

    started = time.time()
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.workers, 8))) as pool:
        list(pool.map(work, todo))
    count, size = write_manifest(words)
    print(f'\nThis run: {done[0]} saved, {len(failed)} failed, {round(time.time() - started)} s.')
    print(f'On disk now: {count} recordings, {size / 1e6:.1f} MB.')
    if failed:
        print('Failed (run the script again to retry only these):')
        for f in failed:
            print('   ', f)
    if stop.is_set():
        raise SystemExit(1)
    print('Review page: http://localhost:8767/tools/audio/review.html')


if __name__ == '__main__':
    main()
