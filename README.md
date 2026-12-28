# Cleverspeak lessons

Interactive lesson books for Cleverspeak, served with GitHub Pages.

Each lesson lives in its own folder named by book, unit and lesson (for example `b1u1l1/`), and is linked from `index.html`.

Recorded voices: see [AUDIO.md](AUDIO.md).

Teacher pen and text tool: `shared/pen.js`, used by every lesson. On the student screen press P (or the faint pen button, bottom right, or "Pen" on the teacher panel) to draw, highlight, erase or type on the slide. Drawings are kept per slide until cleared.
Future character art list: [FUTURE-ASSETS.md](FUTURE-ASSETS.md).
Classroom object drawings and the classroom backdrop: `shared/objects.js` (`CSObj.svg('pencil')`, `CSObj.room()`), used from Lesson 3 on.

Unit 2, 3 and 4 lessons (`b1u2l1/` to `b1u4l4/`) are built from one shared player: edit the lesson file (`tools/u2/b1u2lN.js`, `tools/u3/b1u3lN.js`), the unit extras (`tools/u3/prelude.js`, `tools/u3/extra.css`) or the player (`tools/u2/engine.js`), then run `python3 tools/build.py`. Don't edit the generated `index.html` files by hand. A new unit = a new `tools/uN/` folder with lesson files named `b1uNlM.js`.
Unit 3 voice file list: `node tools/audio_u3.js` (already added to AUDIO.md).
Unit 4 (Home) drawings: family portraits, foods, plates, lids, like/don't-like thumbs and the home backdrop (`CSObj.home()`) are in `shared/objects.js`. Unit 4 voice file list: `node tools/audio_u4.js` (already added to AUDIO.md).

Basic style trial (2026-12-18): `b1u8l3-basic/` is Unit 8 Lesson 3 as clean book pages (type label, one English instruction, one big picture, fixed speech bubbles, the words the child needs), with the same teacher panel. Source: `tools/u8/b1u8l3-basic.js` (its look lives in that file). `tools/build.py` also builds lesson files with a suffix, like `b1u8l3-basic.js`. Not linked from the lessons page yet.

Book and lesson list for the Cleverspeak app: `books.json` (books, units, lessons, parent-friendly goals, key words and sentences, placement notes). Update it whenever a book, unit or lesson is added or renamed, then run `python3 tools/check_books.py` (checks titles and folders against the lessons page, goal wording and American spelling).

Books 5 (Units 2 to 8), 6, 7 and 8 (comic series, the crew) are built by their own small maker in `tools/crew/`: one file per unit with the words, comic, talk task and game of its 4 lessons (`tools/crew/books/bNuM.js`), the shared slides and games (`core.js`, `scenes.js`, `games.js`, `make.js`) and the book names (`books.json`). To rebuild: `npm pack @iconify-json/fluent-emoji-flat` and unpack it, then `python3 tools/crew/build_crew.py <unpacked package folder>`, `python3 tools/crew/catalog.py` (writes the Book 5 to 8 parts of `index.html` and `books.json`) and `python3 tools/check_books.py`. Word pictures in `shared/crew/icons.js` are Microsoft Fluent Emoji (MIT license, https://github.com/microsoft/fluentui-emoji).

Grammar help for teachers (trial, 2026-12-28): `shared/grammar.js` adds a "Grammar" button to the teacher panel (check a sentence, plus five short help pages). The checker is Harper (`shared/harper/`, harper.js 3.2.0, Apache-2.0, https://github.com/Automattic/harper) with our own word lists on top. It runs on the teacher's computer: no AI, no cost, nothing is sent anywhere, and it is only downloaded when a teacher opens Grammar. Lessons that have the button are listed in `GRAMMAR` in `tools/build.py`. Build one lesson: `python3 tools/build.py b1u4l1`. Test: `node tools/check_grammar.js` (needs Playwright).
