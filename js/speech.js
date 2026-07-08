// French Quest - Speech Module (TTS + STT)
const Speech = (() => {
  const synth = window.speechSynthesis;
  let recognition = null;
  let frenchVoice = null;
  let isListening = false;

  function findFrenchVoice() {
    const voices = synth.getVoices();
    frenchVoice = voices.find(v => v.lang === 'fr-CA') ||
                  voices.find(v => v.lang.startsWith('fr-')) ||
                  voices.find(v => v.lang.startsWith('fr'));
    return frenchVoice;
  }

  if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = findFrenchVoice;
  findFrenchVoice();

  function speak(text, options = {}) {
    if (!synth) return Promise.resolve();
    synth.cancel();
    return new Promise((resolve, reject) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = options.lang || 'fr-CA';
      u.rate = options.rate || 0.9;
      u.pitch = options.pitch || 1.0;
      u.volume = options.volume || 1.0;
      if (frenchVoice) u.voice = frenchVoice;
      u.onend = () => resolve();
      u.onerror = (e) => reject(e);
      synth.speak(u);
    });
  }

  function stopSpeaking() { synth.cancel(); }
  function isSpeaking() { return synth.speaking; }
  function isRecognitionSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

  function initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;
    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = 'fr-CA';
    rec.maxAlternatives = 3;
    return rec;
  }

  function startListening(onResult, onEnd, onError) {
    if (!isRecognitionSupported()) {
      onError && onError('Speech recognition not supported. Try Chrome or Edge.');
      return;
    }
    if (isListening) stopListening();
    recognition = initRecognition();
    isListening = true;
    recognition.onresult = (event) => {
      const results = [];
      for (let i = 0; i < event.results.length; i++) {
        const r = event.results[i];
        for (let j = 0; j < r.length; j++)
          results.push({ transcript: r[j].transcript, confidence: r[j].confidence, isFinal: r.isFinal });
      }
      onResult && onResult(results, event.results[event.results.length - 1].isFinal);
    };
    recognition.onend = () => { isListening = false; onEnd && onEnd(); };
    recognition.onerror = (event) => {
      isListening = false;
      let message = 'Speech recognition error.';
      if (event.error === 'not-allowed') message = 'Microphone access denied.';
      else if (event.error === 'no-speech') message = 'No speech detected. Please try again.';
      onError && onError(message);
    };
    try { recognition.start(); } catch(e) { isListening = false; onError && onError('Could not start speech recognition.'); }
  }

  function stopListening() {
    if (recognition && isListening) { recognition.stop(); isListening = false; }
  }

  function scorePronounciation(expected, spoken) {
    if (!spoken || !expected) return { score: 0, matched: [], missed: [], extra: [] };
    const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z\s]/g, '').trim();
    const expectedWords = normalize(expected).split(/\s+/).filter(Boolean);
    const spokenWords = normalize(spoken).split(/\s+/).filter(Boolean);
    const matched = [], missed = [], remaining = [...spokenWords];
    for (const word of expectedWords) {
      const idx = remaining.indexOf(word);
      if (idx !== -1) { matched.push(word); remaining.splice(idx, 1); }
      else missed.push(word);
    }
    const score = expectedWords.length > 0 ? Math.round((matched.length / expectedWords.length) * 100) : 0;
    return { score, matched, missed, extra: remaining };
  }

  return { speak, stopSpeaking, isSpeaking, isRecognitionSupported, startListening, stopListening, scorePronounciation, findFrenchVoice, get isListening() { return isListening; } };
})();
