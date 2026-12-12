# WordRise

[Play WordRise](https://4onv.github.io/WordRise/) · Steal a letter from each floor and ride the lift to three different endings.

To play offline, download the repository, extract the files and open **index.html** in a modern browser. The website includes the fonts, artwork and puzzle generator. No sign-in or installation is required.

For a local web preview run `node server.cjs` and visit [the local game](http://127.0.0.1:4178/). Run `node --test test.cjs` to check the routes, letter counts, first puzzle's minimum and daily rollover. For static hosting copy index.html, style.css, all root browser .js files and assets.

## Play

First visit? Play a guided practice story or skip straight to today. Reopen the tutorial with the question mark. The tutorial never changes your daily progress. My streak counts consecutive daily wins through today or yesterday. Guest wins stay in this browser.

Start with the three-letter word in the lift. Steal one letter from the lit floor. Tap a gap or drag the letter into the lift. The remaining floor word and the new lift word must both be valid. Every floor changes the lift word. Your six-letter result must fill one blank in today's story. Find three different endings.

- Tap a completed floor to rewind there. Lobby starts a new route. You keep solved answers.
- Type a letter and press 1–6 to select an insertion gap from left to right. Arrow keys and Enter also work for the gaps. Backspace undoes.
- Hint suggests a letter, a placement or where to branch. Successful transfers count as moves. Undo is free but does not erase the original move.
- Save a spoiler-free score image or copy a text result. The results card calculates the fewest possible transfers across all three routes. Try matching that score without hints.
- The daily menu opens three separate practice puzzles. You can also replay a completed puzzle from its results screen without altering your score.

## How the daily puzzle works

The daily number starts on December 11, 2026. Each device selects the same puzzle for a given local calendar date and changes it at midnight. A deterministic generator assembles 625 distinct boards and prompts from 62 answer sets and hand-edited clue fragments. Each of the first 62 puzzles uses a different answer set. Later the answer sets recur with different floors and wording. After 625 days the schedule cycles. No scheduled publishing job or external text service is needed. Practice uses separate answers. Daily and practice progress are stored on this device. File and HTTP previews have separate storage.

Each family in puzzles.js has a starting word, three targets, a story and sets of floor words. The vocabulary is curated and may omit valid words. The solver enumerates every legal removal and insertion. The minimum score accounts for shared prefixes when rewinding. Repeating a hint on the same path costs nothing.

## Tests

Run `node --test test.cjs` for the complete schedule. It checks solvability, distinct boards and prompts, separation from practice, legal transfers, scoring and calendar changes. For the touch and keyboard scenarios, start the local server, make Playwright and its Chromium browser available, then run `node tests/browser.cjs`. Run `node tests/finish.cjs` for the animation, spoiler-free score text, PNG download, next puzzle countdown and streak after midnight. The test uses a disposable browser and a simulated clock. It also checks damaged save recovery and that replay leaves the daily score intact.

## Optional accounts

This build defaults to guest play. [Supabase setup and testing](supabase/README.md) covers the private preview, passwordless sign-in and opt-in leaderboard. The player only needs the GitHub Pages URL. Supabase JS 2.120.0 is bundled with its license in assets and loads only when online play is configured.

## Credits

Original WordRise code, puzzle text, generated pixel scenery, animal sprites and custom wordmark created with OpenAI Codex. The artwork is drawn in code. Sounds are synthesized in the browser. The preliminary word search used [first20hours' English frequency list](https://github.com/first20hours/google-10000-english) and [word-list](https://github.com/sindresorhus/word-list). The game ships its own small board vocabularies. Letter transfer puzzles such as [Affix](https://swizzleworks.com/affix) and [BORROW](https://www.derringtoncollaborativeai.com/borrow) informed the initial comparison. The elevator, branching trips and three-answer stories were designed for this project.

[Jersey 10](https://fonts.google.com/specimen/Jersey+10) and [Nunito](https://fonts.google.com/specimen/Nunito) are bundled locally via Fontsource under the SIL Open Font License. See the two license files in assets.
