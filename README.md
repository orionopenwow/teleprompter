# Teleprompter

Read a script from your phone or computer, record it, and save the MP3.

**Open it: https://orionopenwow.github.io/teleprompter/**

1. Pick a script and press **Record**. Allow the microphone the first time.
2. Read the bright line. Tap any line to jump to it, or change the speed.
3. Press **Stop**, listen back, then **Save MP3**.

## How it records

The browser's own recorder captures the microphone with noise filtering and automatic volume turned off. The page then turns the take into a 192 kbps mono MP3 on your device, using [lamejs](https://github.com/zhuker/lamejs). Nothing is uploaded. Takes stay in that browser until you delete them.

It needs a browser such as Safari, Chrome or Edge. Pages opened inside another app often have the microphone blocked.

## Changing the scripts

The scripts are the list named `S` in `index.html`, one spoken line per line.
