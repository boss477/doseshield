const transcript = document.querySelector('#transcript');
const micButton = document.querySelector('#mic-button');
const micLabel = document.querySelector('#mic-label');
const checkButton = document.querySelector('#check-button');
const statusLine = document.querySelector('#status');
const readback = document.querySelector('#readback');
const readbackText = document.querySelector('#readback-text');
const playButton = document.querySelector('#play-button');
const editButton = document.querySelector('#edit-button');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isListening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isListening = true;
    micButton.classList.add('listening');
    micLabel.textContent = 'Listening…';
    micButton.setAttribute('aria-label', 'Stop voice input');
    statusLine.textContent = 'Listening. Say how you take the medicine.';
  };

  recognition.onresult = (event) => {
    const words = Array.from(event.results).map((result) => result[0].transcript).join('');
    transcript.value = words;
  };

  recognition.onerror = (event) => {
    const messages = {
      'not-allowed': 'Microphone permission was blocked. Allow it in your browser settings, or type/dictate your words below.',
      'no-speech': 'I didn’t catch that. Try again, or type/dictate your words below.',
      'network': 'Browser speech recognition needs a network connection. You can still type or use Wispr Flow.',
    };
    statusLine.textContent = messages[event.error] || 'Voice input stopped. You can type or dictate your words below.';
  };

  recognition.onend = () => {
    isListening = false;
    micButton.classList.remove('listening');
    micLabel.textContent = 'Speak';
    micButton.setAttribute('aria-label', 'Start voice input');
    if (transcript.value.trim()) statusLine.textContent = 'Transcript ready. Edit it if needed, then check what I heard.';
  };
} else {
  micButton.title = 'Speech recognition is unavailable in this browser. Use Wispr Flow or type below.';
}

micButton.addEventListener('click', () => {
  if (!recognition) {
    statusLine.textContent = 'This browser does not support speech recognition. Use Wispr Flow to dictate in the text box, or type your words.';
    transcript.focus();
    return;
  }
  if (isListening) recognition.stop();
  else {
    try { recognition.start(); }
    catch { statusLine.textContent = 'Voice input is starting. Please wait a moment and try again.'; }
  }
});

checkButton.addEventListener('click', () => {
  const words = transcript.value.trim();
  if (!words) {
    statusLine.textContent = 'Say or type how you take the medicine first.';
    transcript.focus();
    return;
  }
  readbackText.textContent = `You said: “${words}” Is that correct?`;
  readback.hidden = false;
  statusLine.textContent = 'Please confirm the read-back. This demo does not change or validate your prescription.';
  readback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

playButton.addEventListener('click', () => {
  if (!('speechSynthesis' in window)) {
    statusLine.textContent = 'Spoken playback is unavailable in this browser. The read-back is shown above.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(readbackText.textContent);
  utterance.lang = 'en-IN';
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
});

editButton.addEventListener('click', () => {
  readback.hidden = true;
  transcript.focus();
  statusLine.textContent = 'Edit your words, then check again.';
});

window.addEventListener('beforeunload', () => window.speechSynthesis?.cancel());
