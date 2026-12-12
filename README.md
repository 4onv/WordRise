# WordRise

[Play WordRise](https://4onv.github.io/WordRise/) · Steal a letter from each floor and ride the lift to three different endings.

To play offline, download the repository, extract the files and open **index.html** in a modern browser. The website includes the fonts, artwork and all eight puzzles. No sign-in or installation is required.

For a local web preview run `node server.cjs` and visit [the local game](http://127.0.0.1:4178/). Run `node --test test.cjs` to check the routes, letter counts, first puzzle's minimum and daily rollover. For static hosting copy index.html, style.css, art.js, puzzles.js, play.js and assets.

## Play

Start with the three-letter word in the lift. Steal one letter from the lit floor. Tap a gap or drag the letter into the lift. The remaining floor word and the new lift word must both be valid. Every floor changes the lift word. Your six-letter result must fill one blank in today's story. Find three different endings.

- Tap a completed floor to rewind there. Lobby starts a new route. You keep solved answers.
- Type a letter and press 1–6 to select an insertion gap from left to right. Arrow keys and Enter also work for the gaps. Backspace undoes.
- Hint suggests a letter, a placement or where to branch. Successful transfers count as moves. Undo is free but does not erase the original move.
- The results card calculates the fewest possible transfers across all three routes. Try matching that score without hints.
- The daily menu opens the other seven puzzles as practice. Replay a completed puzzle from its results screen.

## Version one

The daily number starts on December 11, 2026. This prototype cycles through eight hand-authored boards at local midnight. Practice uses the same pool, so later dailies may look familiar. Play history is local to this browser and origin. File and HTTP previews have separate storage. The puzzles use small curated word lists and may omit real words. The answer sets are fixed and all puzzles are solvable offline.

Each entry in puzzles.js contains a lobby word, the floors in ascending order, three answers, the story with three blanks and the allowed vocabulary. Solve enumerates every legal letter removal and insertion. Shortest checks all successful route orders, retaining their shared prefixes. A new building should pass the tests before release.

## Credits

Original WordRise code, puzzle text, generated pixel scenery, animal sprites and custom wordmark created with OpenAI Codex. The artwork is drawn in code. Sounds are synthesized in the browser. The preliminary word search used [first20hours' English frequency list](https://github.com/first20hours/google-10000-english). The game ships its own small board vocabularies. Letter transfer puzzles such as [Affix](https://swizzleworks.com/affix) and [BORROW](https://www.derringtoncollaborativeai.com/borrow) informed the initial comparison. The elevator, branching trips and three-answer stories were designed for this project.

[Jersey 10](https://fonts.google.com/specimen/Jersey+10) and [Nunito](https://fonts.google.com/specimen/Nunito) are bundled locally via Fontsource under the SIL Open Font License. See the two license files in assets.
