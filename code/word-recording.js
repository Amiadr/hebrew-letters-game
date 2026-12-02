// Hebrew Letters Game — recording a word in the teacher's (or parent's) own voice
// The recording is trimmed, levelled and stored on the word itself as a small WAV data URL
// (word.heRecording for the Hebrew word, word.enRecordings[text] for each English word),
// so it travels with backups and sync like any other field of the word. sayWord() plays it before anything else.

const REC_MAX_MS = 4000;      // a word is short; the recording stops by itself after this
const REC_RATE   = 22050;     // sample rate of the stored recording (about 44 KB per second)
let _recSession  = null;      // the recording in progress

function canRecordAudio() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

function isRecordingWord() {
    return !!_recSession;
}

// iPhone/iPad: the "playback" session the game uses does not allow the microphone
function _setAudioSession(type) {
    try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* not supported */ }
}

// Starts recording from the microphone. Throws Error('unsupported' | 'denied' | 'nomic' | 'failed').
// onTimeLimit is called when the time limit is reached (the caller then calls stopWordRecording).
async function startWordRecording(onTimeLimit) {
    if (!canRecordAudio()) throw new Error('unsupported');
    cancelWordRecording();
    stopWordAudio();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    _setAudioSession('play-and-record');
    let stream;
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
    } catch (e) {
        _setAudioSession('playback');
        const name = e && e.name;
        throw new Error(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied'
                      : name === 'NotFoundError' || name === 'OverconstrainedError' ? 'nomic' : 'failed');
    }
    let recorder;
    try {
        recorder = new MediaRecorder(stream);
    } catch (e) {
        stream.getTracks().forEach(t => t.stop());
        _setAudioSession('playback');
        throw new Error('unsupported');
    }
    const chunks = [];
    const session = { stream, recorder, timer: null };
    session.done = new Promise(resolve => {
        recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        recorder.onstop  = () => resolve(new Blob(chunks, { type: recorder.mimeType || (chunks[0] && chunks[0].type) || '' }));
        recorder.onerror = () => resolve(null);
    });
    recorder.start();
    session.timer = setTimeout(() => { if (_recSession === session && onTimeLimit) onTimeLimit(); }, REC_MAX_MS);
    _recSession = session;
}

async function _endRecordingSession() {
    const session = _recSession;
    if (!session) return null;
    _recSession = null;
    clearTimeout(session.timer);
    try { if (session.recorder.state !== 'inactive') session.recorder.stop(); } catch (e) { /* already stopped */ }
    const blob = await session.done;
    session.stream.getTracks().forEach(t => t.stop());     // releases the microphone
    _setAudioSession('playback');
    return blob;
}

// Stops the recording and returns { dataURL, seconds }, or null when no speech was heard.
async function stopWordRecording() {
    const blob = await _endRecordingSession();
    if (!blob || !blob.size) return null;
    try { return await processRecordedAudio(await blob.arrayBuffer()); } catch (e) { return null; }
}

// Stops without keeping anything
function cancelWordRecording() {
    if (_recSession) _endRecordingSession();
}

// Raw recorded file → mono, silence trimmed from both ends, levelled, 22 kHz WAV.
async function processRecordedAudio(arrayBuffer) {
    const ctx = getAudioCtx();
    const decoded = await new Promise((resolve, reject) => ctx.decodeAudioData(arrayBuffer, resolve, reject));
    const n = decoded.length, rate = decoded.sampleRate, channels = decoded.numberOfChannels;
    const mono = new Float32Array(n);
    for (let c = 0; c < channels; c++) {
        const data = decoded.getChannelData(c);
        for (let i = 0; i < n; i++) mono[i] += data[i] / channels;
    }
    let mean = 0;
    for (let i = 0; i < n; i++) mean += mono[i];
    mean /= n || 1;
    for (let i = 0; i < n; i++) mono[i] -= mean;

    // Loudness in 20 ms steps
    const win = Math.max(1, Math.round(rate * 0.02));
    const env = [];
    for (let s = 0; s + win <= n; s += win) {
        let e = 0;
        for (let i = s; i < s + win; i++) e += mono[i] * mono[i];
        env.push(Math.sqrt(e / win));
    }
    if (env.length < 8) return null;
    const sorted = env.slice().sort((a, b) => a - b);
    const loudest = sorted[sorted.length - 1], floor = sorted[Math.floor(sorted.length * 0.1)];
    if (loudest < 0.01) return null;                              // silence
    const threshold = Math.max(loudest * 0.05, floor * 2.5, 0.003);
    // Speech = three loud steps in a row, so the click of the button is not taken for the start of the word
    const loud = i => env[i] > threshold;
    let first = -1, last = -1;
    for (let i = 0; i + 2 < env.length; i++) if (loud(i) && loud(i + 1) && loud(i + 2)) { first = i; break; }
    for (let i = env.length - 1; i >= 2; i--) if (loud(i) && loud(i - 1) && loud(i - 2)) { last = i; break; }
    if (first < 0 || last < first) return null;
    const start = Math.max(0, first * win - Math.round(rate * 0.08));
    const end   = Math.min(n, (last + 1) * win + Math.round(rate * 0.12));
    if ((end - start) / rate < 0.15) return null;

    const samples = await _resampleAudio(mono.subarray(start, end), rate, REC_RATE);
    let peak = 0;
    for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
    if (!peak) return null;
    const gain = 0.89 / peak, fade = Math.round(REC_RATE * 0.015), out = new Float32Array(samples.length);
    for (let i = 0; i < samples.length; i++) {
        const edge = Math.min(1, i / fade, (samples.length - 1 - i) / fade);
        out[i] = samples[i] * gain * edge;
    }
    return { dataURL: _wavDataURL(out, REC_RATE), seconds: out.length / REC_RATE };
}

async function _resampleAudio(samples, fromRate, toRate) {
    if (fromRate === toRate) return samples;
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const length = Math.max(1, Math.ceil(samples.length * toRate / fromRate));
    try {
        const offline = new Offline(1, length, toRate);
        const buffer = offline.createBuffer(1, samples.length, fromRate);
        buffer.getChannelData(0).set(samples);
        const source = offline.createBufferSource();
        source.buffer = buffer;
        source.connect(offline.destination);
        source.start();
        const rendered = await new Promise((resolve, reject) => {
            offline.oncomplete = e => resolve(e.renderedBuffer);
            const promise = offline.startRendering();
            if (promise && promise.catch) promise.catch(reject);
        });
        return rendered.getChannelData(0);
    } catch (e) {
        // Very old browser: plain linear interpolation
        const out = new Float32Array(length), step = fromRate / toRate;
        for (let i = 0; i < length; i++) {
            const pos = i * step, a = Math.floor(pos), b = Math.min(samples.length - 1, a + 1);
            out[i] = samples[a] + (samples[b] - samples[a]) * (pos - a);
        }
        return out;
    }
}

function _wavDataURL(samples, rate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2), view = new DataView(buffer);
    const text = (offset, s) => { for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i)); };
    text(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVE');
    text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    text(36, 'data'); view.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i++) {
        const s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return 'data:audio/wav;base64,' + btoa(binary);
}
