# DoseShield — Phase 1: Voice check-in

A small browser demo for confirming what a person says about a fictional prescription. It demonstrates speech input, an editable transcript, a read-back confirmation, and spoken playback.

## Run it

Open `index.html` in a modern browser. Microphone speech recognition generally requires HTTPS or `localhost`; if opening the file directly blocks the microphone, serve this folder locally (for example, `python -m http.server 8000`) and open `http://localhost:8000`.

Browser speech recognition support varies. If it is unavailable, use Wispr Flow to dictate into the editable text box or type a correction. Spoken playback uses the browser's built-in speech synthesis when available.

## Demo boundary

- The prescription is fictional and printed.
- The app only repeats the user's words for confirmation; it does not extract, validate, recommend, or change medication instructions.
- Do not enter real health information in this demo.
- Speech recognition may be processed by the browser's speech service; microphone access begins only after the user presses **Speak**.
