# Future character art (wish list)

Art the lessons would use if Jaypee draws it. Lessons never wait for it: until a file exists, each lesson uses the approved art below as a stand-in.
Same spec as the locked characters: transparent PNG, one file per expression, identical head framing to the existing face busts, no text or background.

| Character | Needed (final art) | Temporary art used now | First used in |
|---|---|---|---|
| Isla, Alex, Leo, Zoe | happy, sad, tired, excited, surprised, OK faces on the full-body front pose | TEMPORARY: `shared/expressions/<name>_<face>.png`, made from each character's own approved front art by redrawing only the eyes and mouth (`tools/expr.py`). Replace with drawn files of the same names. | Lesson 2 |
| Alex | wave pose, mouth shapes for lip sync | wiggle animation | Lesson 1 |
| Leo | wave pose, mouth shapes for lip sync | wiggle animation | Lesson 1 |
| Isla, Zoe | thinking face on the full body (bust art exists) | bust art (Lesson 1 only) | Lesson 1 |
| All four | holding a small object (pen, pencil, eraser, ruler, notebook) | object card shown next to the character | Lessons 3 and 4 |
| Alex, Leo, Zoe | pointing pose (Isla already has one) | magnifier icon over the object | Lesson 4 |
| All four | searching / looking pose (hand over eyes, or with a magnifier) | magnifier icon | Lesson 4 |
| Scene | classroom background in the character art style | simple drawn classroom (shared/objects.js) | Lessons 3 and 4 |
| Objects | pen, pencil, eraser, ruler, notebook, desk, chair, bag, mystery box in the character art style | simple flat drawings (shared/objects.js) | Lessons 3 and 4 |

Isla's pointing pose (from her approved sheet) is used from Lesson 3 on: `b1u1l1/assets/isla_point.png`.

To swap in final art: keep the same canvas size and position as `b1u1l1/assets/<name>_front.png` (Isla: `isla_base.png`), any resolution, same file names in `shared/expressions/`.

Decided by Marc on 2026-12-13: keep temporary art, don't redesign characters, don't delay lessons for missing art. All 4 characters must show every feeling (Marc, 2026-12-13).
