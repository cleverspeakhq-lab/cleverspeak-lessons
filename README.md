# Cleverspeak lessons

Interactive lesson books for Cleverspeak, served with GitHub Pages.

Each lesson lives in its own folder named by book, unit and lesson (for example `b1u1l1/`), and is linked from `index.html`.

Recorded voices: see [AUDIO.md](AUDIO.md).

Teacher pen and text tool: `shared/pen.js`, used by every lesson. On the student screen press P (or the faint pen button, bottom right, or "Pen" on the teacher panel) to draw, highlight, erase or type on the slide. Drawings are kept per slide until cleared.
Future character art list: [FUTURE-ASSETS.md](FUTURE-ASSETS.md).
Classroom object drawings and the classroom backdrop: `shared/objects.js` (`CSObj.svg('pencil')`, `CSObj.room()`), used from Lesson 3 on.

Unit 2 lessons (`b1u2l1/` to `b1u2l4/`) are built from one shared player: edit `tools/u2/b1u2lN.js` (lesson content) or `tools/u2/engine.js` (player), then run `python3 tools/build_u2.py`. Don't edit the generated `b1u2lN/index.html` by hand.
