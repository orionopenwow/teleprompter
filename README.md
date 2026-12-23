# Teleprompter

Read a script from your phone or computer, record it, and save the MP3.

**Open it: https://orionopenwow.github.io/teleprompter/**

1. Pick a script and press **Record**. Allow the microphone the first time.
2. Read the bright line. Tap any line to jump to it, or change the speed.
3. Press **Stop**, listen back, then save or send the MP3. The button at the bottom of the list sends every new take at once.

## Put it on your home screen

- **iPhone:** open the link in Safari, tap Share, then Add to Home Screen. The Home Screen app keeps its own takes, so save any you made in Safari first.
- **Android:** open the link in Chrome, open the menu, then Add to Home screen.

It opens without a connection and shows the scripts it saw last.

## Adding and changing scripts

The scripts are in `scripts.json`. Each has an `id` (used in the file names, so keep it once people have recorded), a `title`, a `note`, a `group`, and `lines`, one spoken line each. A page that is open looks for changes every 30 seconds and whenever you come back to it. It never changes the text during a recording.

## How it records

The browser's own recorder captures the microphone with noise filtering and automatic volume turned off. The page then turns the take into a 192 kbps mono MP3 on your device, using [lamejs](https://github.com/zhuker/lamejs). Nothing is uploaded. Takes stay in that browser until you delete them.

It needs a browser such as Safari, Chrome or Edge. Pages opened inside another app often have the microphone blocked.
