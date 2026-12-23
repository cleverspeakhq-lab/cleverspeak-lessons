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

| Alex, Leo, Zoe | holding art supplies (palette and brushes), painting at an easel (Isla already has both) | Isla uses her approved art-supplies and painting poses; the others stand next to the drawn objects | Unit 2 Lessons 1 and 3 |
| Alex | holding a paint pot, and showing a finished picture | paint pot drawn next to him, picture shown on a card | Unit 2 Lesson 3 (story) |
| Isla, Alex | story moments: both reaching for the paint, sharing the paint, showing pictures ("Look!" "Cool!") | front poses with the matching face (surprised, happy, excited) | Unit 2 Lesson 3 (story) |
| Scene | art table / art room background in the character art style | classroom backdrop + simple table (shared/objects.js) | Unit 2 Lesson 1 |
| Objects | paint, paper, chalk, yarn, glue, tape, paint pot, crayon, marker, balloon, brush in the character art style | simple flat drawings in shared/objects.js (colour can be changed in code) | Unit 2 |

| Scene | birthday party background (balloons, bunting) in the character art style | sky backdrop + drawn bunting and number balloons (shared/objects.js balloon) | Unit 3 Lesson 1 |
| Toys | doll, ball, car, kite, game, marble, puzzle, card, toy box, basket, star token, building block in the character art style | simple flat drawings in shared/objects.js (`CSObj.svg('kite')`, colour can be changed in code) | Unit 3 |
| All four | holding a toy (ball, kite, toy box) | toy drawn next to the character | Unit 3 Lessons 2 and 4 |
| Leo, Zoe | story moments: both reaching for the ball, passing the ball, throwing it into the basket, cheering | front poses with the matching face (surprised, happy, excited) and a ball that flies into the basket | Unit 3 Lesson 3 (story) |
| All four | gestures for turn-taking: open hand ("It's your turn."), hand on chest ("It's my turn."), thumbs up ("Good job!") | simple icons on the phrase cards; the teacher does the gesture | Unit 3 Lesson 3 |
| Scene | toy shop shelves; board game path | drawn shelves and squares | Unit 3 Lessons 2 and 4 |

| Scene | home / living room and dining table background in the character art style | simple drawn home backdrop (`CSObj.home()`) and table (shared/objects.js) | Unit 4 |
| People | DONE for parents: official family art (each friend with their mother and father) in `shared/families/` (`<friend>_family.jpg`, `<friend>_mother.png`, `<friend>_father.png`, cut from Marc's "Four Families" sheet). STILL NEEDED: brother, sister, grandmother, grandfather in the character art style (and whether any friend has siblings or grandparents) | simple flat portraits in shared/objects.js (`CSObj.svg('grandmother')`); also used for the child's own pretend picture | Unit 4 Lesson 1 |
| Food | juice, chicken, fish, ice cream, cookie, pizza, rice, cake, bread, plate, food cover in the character art style | simple flat drawings in shared/objects.js | Unit 4 Lessons 2 to 4 |
| All four | holding out an object ("Here you are."), taking it ("Thank you."), eating a cookie | front poses with the matching face; the cookie moves between them | Unit 4 Lesson 3 (story) |
| Zoe, Alex | story moments: cookie falling, Zoe helping, eating together | front poses with surprised / sad / happy faces | Unit 4 Lesson 3 (story) |

Isla's pointing pose (from her approved sheet) is used from Lesson 3 on: `b1u1l1/assets/isla_point.png`.
Isla's art-supplies and painting poses (from her approved sheet) are used in Unit 2: `b1u1l1/assets/isla_art.png`, `b1u1l1/assets/isla_paint.png`.

To swap in final art: keep the same canvas size and position as `b1u1l1/assets/<name>_front.png` (Isla: `isla_base.png`), any resolution, same file names in `shared/expressions/`.

Decided by Marc on 2026-12-13: keep temporary art, don't redesign characters, don't delay lessons for missing art. All 4 characters must show every feeling (Marc, 2026-12-13).

| Scene | park background (sky, grass, path) in the character art style | simple drawn park backdrop (`parkBg()` in tools/u5/prelude.js) | Unit 5 |
| Park | flower, tree, rock, river, hill, lake in the character art style | simple flat drawings in tools/u5/prelude.js (`PK('tree')`) | Unit 5 Lessons 1, 3, 4 |
| Actions | all four friends playing soccer, jumping rope, flying a kite, riding a bike (and a "can't" try: wobbling, kite falling) | the drawn ball, goal, rope, kite or bike moves next to the character; the character hops; a "can't" try wobbles with the OK face | Unit 5 Lesson 2 |
| Zoe, Leo | story moments: kite stuck in the tree, Zoe asking for help, Leo getting the kite, Leo's ball in the lake | front poses with sad / happy faces, drawn kite and tree | Unit 5 Lesson 3 (story) |
| Objects | kite in pieces (kite, bows, tail, string), ladder, stick, net, toy car, gesture icon for "help" | simple flat drawings in tools/u5/prelude.js | Unit 5 Lesson 3 |
| Creatures | turtle, frog, spider, ant in the character art style (friendly faces) | simple flat drawings in tools/u5/prelude.js | Unit 5 Lesson 4 |
| All four | looking through binoculars / a magnifier | binocular spotlight and magnifier icon | Unit 5 Lessons 1 and 4 |

## Book 1 Unit 6 (The Zoo)

| Who / what | Needed | Temporary art now | Where |
|---|---|---|---|
| Animals | monkey, elephant, tiger, bear, kangaroo, penguin, snake, giraffe, lion, zebra in the character art style (side view facing right, plus front if possible) | simple flat drawings in `tools/u6/prelude.js` (`ZOO.svg('lion')`) | Unit 6 |
| Animals moving | each animal running, hopping, swimming, walking (or a short loop) | the same drawing bounces / slides with a CSS animation; "can't" = head shake | Unit 6 Lesson 4 |
| Places | tree, rock, water (pool), box, bench in the character art style | simple flat drawings in `tools/u6/prelude.js` | Unit 6 Lesson 2 |
| Scene | zoo background (fence, path, trees, hills) in the character art style | drawn zoo backdrop (`zooBg()` in `tools/u6/prelude.js`) | Unit 6 |
| Zookeeper | a friendly zookeeper (adult, uniform and cap), neutral pose and pointing / helping pose | simple flat bust (`ZOO.svg('keeper')`) | Unit 6 Lesson 3 |
| All four | story moments: Leo looking at penguins, Isla looking back worried, Leo asking the zookeeper, the friends together again | front poses with matching faces (surprised / OK / sad / happy) | Unit 6 Lesson 3 (story) |
| Gestures | Where are you?, I don't know (shrug), Excuse me (hand up), I'm sorry (hand on heart), That's OK (thumbs up), Wait, Look | simple icons in `tools/u6/prelude.js` | Unit 6 Lesson 3 |
| Lost and found | desk / counter in the character art style | a drawn panel with bag, ball, kite, doll (shared/objects.js) | Unit 6 Lesson 3 |

## Book 1 Unit 7 (Science Day)

| Who / what | Needed | Temporary art now | Where |
|---|---|---|---|
| Body poster | a friendly child figure for a "body poster" (front view, barefoot, hands open so fingers and toes show), with each part on its own layer (arms, hands, fingers, legs, feet, toes, eyes, nose, mouth, ears) so parts can glow and move | flat drawing in `tools/u7/prelude.js` (`bodySvg()`), parts glow coral and move with CSS | Unit 7 Lessons 1, 2, 3 |
| Body cards | arm, hand, finger, leg, foot, toe, eye, nose, mouth, ear (one and two of each) in the character art style | crops of the body poster with the part glowing (`partSvg('hands')`) | Unit 7 Lessons 1, 2, 3 |
| Face puzzle | loose face parts (eyes, nose, mouth, ears, one eye, one ear) for Funny Face Fix | simple drawings (`loose('eyes')`) | Unit 7 Lesson 2 |
| All four | face close-ups with the face parts marked (to point at eye, nose, mouth, ear) | the "OK" face picture in a round window with rings at measured points (`FM` in prelude.js) | Unit 7 Lesson 2 |
| All four | a short-sleeve / barefoot pose doing moves (wave arms, shake hands, wiggle fingers, tap feet) | the body poster moves instead | Unit 7 Lesson 1 |
| Scene | Science Day classroom: science table, flask with bubbles, magnifier | the approved classroom backdrop + drawn table, flask (bubbles animate), magnifier | Unit 7 Lessons 1-3 |
| Story | Zoe behind Alex at the science show, Zoe asking, Alex moving; Leo holding a big poster in front of Isla | front poses with matching faces (OK / sad / happy), drawn poster on an easel | Unit 7 Lesson 3 |
| Gestures | Excuse me (hand up), I can't see (eye and a wall), Sure (thumbs up), Thank you (heart) | simple icons (`SCI.svg('g_excuse')`) | Unit 7 Lesson 3 |
| Things in the way | big plant, big box, poster on an easel | simple drawings | Unit 7 Lesson 3 |
| Routines | a child washing their face, washing their hands, brushing their hair, brushing their teeth (or each friend doing them) | simple drawings of a generic child (`SCI.svg('brush_teeth')`) | Unit 7 Lesson 4 |
| Bathroom | bathroom background (sink, mirror, towel, window with sun or moon); soap, towel, toothbrush, hairbrush | drawn backdrop (`bathBg()`) and simple objects | Unit 7 Lesson 4 |

## Book 1 Unit 8 (The Toy Store)

| Who / what | Needed | Temporary art now | Where |
|---|---|---|---|
| Toys | teddy bear, ball, doll, robot, toy car, kite, block, drum, toy train (short and long), pencil (short and long) in the character art style | simple flat drawings in `tools/u8/prelude.js` (`U8.svg('teddy')`) | Unit 8 Lesson 1 (also 3) |
| Old / new | an old version (worn, patched) and a new version (shiny) of the toys | same drawing: faded colors + a patch for old, twinkling sparkles for new | Unit 8 Lesson 1 |
| Cars | toy cars showing fast, slow, noisy, quiet (one car and a group) | one drawn car in 5 colors with cues: speed lines, a snail, sound waves, a "quiet" speaker | Unit 8 Lesson 2 |
| Vehicles | bus, truck, train, boat (side views) | simple flat drawings in `tools/u8/prelude.js` | Unit 8 Lesson 4 |
| Scenes | toy store inside, reading corner / library, toy store window looking out on town, trip map with a river | drawn backdrops (`storeBg()`, `readBg()`, `windowBg()`, `mapBg()`) | Unit 8 |
| Places / icons | sleeping baby, race flag, library books, party balloons, toy store, zoo, park, garage | simple icons in `tools/u8/prelude.js` | Unit 8 Lessons 2, 3, 4 |
| Gestures | please (hands together), be quiet (finger on lips), OK (thumbs up), I'm sorry (hand on heart), thanks (hand and heart), this (open hand), that (pointing) | simple icons in `tools/u8/prelude.js` | Unit 8 Lessons 3, 4 |
| Leo, Alex | story: Leo reading, Alex playing a drum, Leo asking kindly, reading together | Leo's book pose + front poses with matching faces, drawn drum | Unit 8 Lesson 3 (story) |
| All four | holding a toy, pointing out of a window, sitting in a bus / boat | front poses; Isla uses her pointing pose for "that / those" | Unit 8 |
| Sounds | vehicle and toy sounds (car, horn, drum, robot, bus, truck, train, boat) | made in the browser (Web Audio), no files | Unit 8 Lessons 2-4 |

## Book 2 Unit 1 (Feelings and Needs)

| Character | Needed (final art) | Temporary art used now | First used in |
|---|---|---|---|
| Isla, Alex, Leo, Zoe | worried, scared, angry, calm, cold, hot faces on the full-body front pose | TEMPORARY: `shared/expressions/<name>_<face>.png`, made from each character's approved front art by redrawing only the eyes, brows and mouth (`tools/expr_b2.py`). Replace with drawn files of the same names. Thirsty uses the hot face + an empty glass. | Book 2 Unit 1 Lesson 1 |
| All four | wearing a jacket (cold), by a sunny window (hot), crossed arms (angry), yawning (tired), drinking from a glass, lying down to rest, sitting on a chair | the face + a drawn icon (snowflakes, sun, glass, pillow, chair) | Book 2 Unit 1 Lessons 1, 2, 4 |
| Isla | reading (sitting) and sitting poses: DONE, from her approved sheet, now in `shared/poses/isla_read.png`, `isla_sit.png` | | Book 2 Unit 1 Lessons 2, 4 |
| Zoe, Alex | story moments: Zoe's picture tearing, Alex offering help, fixing it together with tape, holding the fixed picture | face close-ups + drawn torn / taped picture | Book 2 Unit 1 Lesson 3 (story) |
| Alex | carrying a box of art things that are falling out | front pose + drawn box in front of him | Book 2 Unit 1 Lesson 3 |
| Scene | art room in the character art style | classroom backdrop + drawn art shelf and pictures (`artRoom()` in `tools/b2u1/prelude.js`) | Book 2 Unit 1 |
| Objects | torn picture, tape, art folder, coloured pencils, art set, loudspeaker, glass of water, chair, pillow, ball, speech bubbles | simple flat drawings in `tools/b2u1/prelude.js` (`B2.svg('torn')`) | Book 2 Unit 1 |
| Book 2 | cover for the lessons page | Cleverspeak mark | Lessons page |

## Book 2 Unit 2 (Helping and Caring)

| Who / what | Needed | Temporary now | Used in |
|---|---|---|---|
| Leo | sitting on the ground holding his lower leg (mild ouch, no injury shown) | standing front pose, worried face + red "ouch" marks on his leg (`hurtFig()` in `tools/b2u2/prelude.js`) | Book 2 Unit 2 Lesson 1 |
| Alex, Isla | holding a hand / holding an arm | front pose, worried face + "ouch" marks on that part | Book 2 Unit 2 Lesson 1 |
| All four | pointing to head, hand, arm, leg | front pose + an orange ring on the part (`bodyPic()`) | Book 2 Unit 2 Lesson 1 |
| Alex, Isla, Zoe, Leo | dropping crayons, picking up, opening an art box, looking for a ruler, carrying a box together, handing things over ("Here you are") | face close-ups or front poses + drawn objects | Book 2 Unit 2 Lessons 2, 3, 4 |
| Scene | outdoor play area in the character art style | flat sky, grass, trees (`playArea()`) | Book 2 Unit 2 Lesson 1 |
| Objects + actions | crayons, art box (closed/open), pencil, ruler, bag, carry box, messy/clean art table, bookshelf; action pictures carry, pick up, open, find, clean up, put away, share | simple flat drawings in `tools/b2u2/prelude.js` | Book 2 Unit 2 |

## Book 2 Unit 3 (Food and Choices)

| Who / what | Needed | Temporary now | Used in |
|---|---|---|---|
| Isla | standing behind a cafe counter, serving / handing over food | front pose behind a drawn counter (`counter()` in `tools/b2u3/prelude.js`) | Book 2 Unit 3 Lesson 1 |
| Zoe, Alex | Zoe offering a snack, Alex eating / saying "No, thank you" | face close-ups beside the food | Book 2 Unit 3 Lesson 3 |
| All four | sitting at a lunch table, holding spoon / fork / cup | front poses behind a drawn table (`lunchTable()`) | Book 2 Unit 3 |
| Scene | small cafe with picture menu in the character art style | plain wall, drawn menu board + counter (`cafe()`) | Book 2 Unit 3 Lessons 1 |
| Objects | sandwich, soup, pasta, salad, burger, milk, lemonade, apples, bananas, grapes, carrots, cheese, fruit bowl, crackers, yogurt, muffin, spoon, fork, cup, plate, tray, thumbs up/down | simple flat drawings in `tools/b2u3/prelude.js` | Book 2 Unit 3 |

## Book 2 Units 4 to 8

All drawn as simple flat temporary art in `tools/b2x_art.js` (shared by Units 4 to 8). Characters stay in their master outfits; clothes are shown as separate pictures with a ring on the matching body part.

| Who / what | Needed | Temporary now | Used in |
|---|---|---|---|
| Clothes | T-shirt, hoodie, pants, shorts, skirt, dress, shoes, sneakers, socks, overalls, jacket, raincoat, boots, hat, scarf, gloves, sunglasses | flat drawings | Unit 4 |
| All four | wearing raincoat/boots, scarf/gloves, costumes; holding up shoes | master front poses + clothes pictures | Unit 4 |
| Weather | sunny, rainy, snowy (cards + window views) | flat drawings | Unit 4 Lesson 3 |
| Actions | reading, drawing, singing, dancing, running, writing, clapping, jumping, swimming; hopscotch, tag, hide-and-seek | stick-figure style icons | Unit 5 |
| Rooms + things | kitchen, bedroom, bathroom, living room, bed, sofa, table, box, lamp, teddy bear, pillow, blanket, basket, books, shelf, door, house; in/on/under/next to diagrams | flat drawings | Unit 6 |
| Routines | wake up, get dressed, eat breakfast, go to school, go home, watch TV, do homework, eat dinner, take a bath | icons | Unit 7 |
| Clocks | 1 to 12 o'clock faces | drawn clock | Unit 7 Lesson 3 |
| School | English, art, math, music subject cards; calendar; Monday to Sunday day cards | flat drawings | Unit 8 |
| Faces | sleepy (Book 2 Unit 1 Lesson 2) | copy of the tired face (`shared/expressions/*_sleepy.png`) | Book 2 Unit 1 |

## Book 3 Unit 1 (Things to Eat)
Temporary flat drawings in tools/b3u1/prelude.js (end of file). Replace with final art when ready:
- Snacks: popcorn, pretzels, ice pops, hot chocolate
- Lunch: noodles, dumplings, beans, corn
- Vegetables: onion, pepper, cabbage, potato, tomato, mushroom, carrot (single + plural versions), eggs
- Meals: fruit salad, vegetable soup, omelet, smoothie; cooking pot; picture-only soup recipe card; tick / cross marks
- No cooking or eating poses for the characters yet (standing art + food pictures used instead)

## Book 3 Units 2 to 4 (Around Town, People in Town, Getting Together)
Temporary flat drawings in tools/b3_art.js. Replace with final art when ready:
- Town places (picture signs, no words): park, movie theater, supermarket, post office, department store, library, restaurant, animal hospital; town map; T-junction direction map; direction arrows
- Town actions: shop, watch a movie, borrow books, mail letters, buy groceries
- Workers (head and shoulders, not the main characters): cashier, librarian, postal worker, salesperson, server, vet, cook, bus driver, pilot, firefighter, doctor; job-action pictures
- Shop items with price tags: umbrella, cap, watch, wallet
- Health: headache, stomachache, fever, cough (generic child)
- Extended family: aunt, uncle, cousins
- Tableware in each friend's colour; chopsticks, scissors, computer, ruler; use pictures (eat noodles, cut paper, draw a line, type words)
- Flags (simplified): Japan, South Korea, Vietnam, Mexico, Brazil. Check against official flags before final art.
- No action poses for the characters (shopping, reading, mailing, cooking): face + picture used instead

## Book 3 Units 5 to 8 (Fun in the Park, Helping Out, Out and About, Things We Use)
Temporary flat drawings in tools/b3_art2.js. Replace with final art when ready:
- Full-body park people (not the main characters): tall, short, old, young, strong, weak, man, woman, boy, girl; named people Mark, June, Lucy, Amy, Tom, Ben, Sam, Kim
- The friends' own things, big: Isla's bow, Zoe's headband, Leo's glasses, Alex's backpack; thumbs up (nice)
- hard / soft / heavy / light pictures (marble, pillow, sofa, balloon with arrows), big box of books
- Chores: make my bed, clean my room, do laundry, walk the dog, set the table, wash the dishes, sweep the floor, take out the garbage, water the plants, wash the car, clean up
- How-often week strips (always / sometimes / never); before school / after school; come over (house); Saturday calendar; don't run / don't jump signs; ready / not yet / no marks
- Places: beach, aquarium, pool, bookstore, pharmacy, bakery, hair salon, coffee shop, flower shop; clue pictures for each
- Clocks with half hours (4:30, 12:30, 2:30, 5:00); weather cloudy, windy, stormy; today / yesterday calendars
- Classroom things: dictionary, calculator, stapler, globe, tablet, folder, bookshelf, wall, posters, paintbrushes, glue sticks, sharpeners, magazines (plural = 3 copies)
- Spelling: cat, bus, sun + letter tiles
- No action poses for the characters (doing chores, swimming, spelling): face + picture used instead

## Book 5 Unit 1 (Meet the Crew, comic series)
Crew art in shared/b5/ is CUT from Jaypee's model sheets (2026-12-19), so it is small (about 330 px wide, upscaled 3x). Replace with the full-size transparent PNGs when ready (same file names):
- Poses per character: <name>_stand / talk / think / cheer / point / wave / books / listen / ball / thumbs / arms (only the ones on each sheet)
- Head close-ups: shared/b5/heads/<name>_<expression>.png (the 10 expressions on each sheet)
- NEEDED: a "tired" face for every character (MJ uses her "sad" face, the others "worried")
- NEEDED: a waving pose for MJ, Mark, Nell and June (only Lucy has one), and a full-crew comic scene without the name labels
- group.jpg = the group picture from the character upload, name labels cropped off
- Example place postcards (Tokyo, London, Sydney, New York, "somewhere else") are simple drawings in tools/b5_comic.js
- Mark's shirt and scarf show the real Arsenal name and crest (trademark): a made-up team crest is safer for a product we sell

## Book 4 Units 1 to 4 (My World, My Adventures)
Temporary flat drawings in tools/b4_art.js (2026-12-20). Replace with real art when ready:
- Book 4 cover: DONE 2026-12-20, Marc's real cover (shared/books/book4-cover.jpg, full size /mnt/project-files/brand/book4-cover.png).
- Hobbies: cycling, taking photos (camera), chess, basketball, baking, fishing, camping, gardening; tennis
- Talents: roller skate, piano, "Hello!" bubble (speak English), juggling, drums, magic hat, guitar; talent star, practice, show, stage, costume
- How often: 7-day calendar cards (every day, on weekends, once a week, twice a week) + 5-day "usually" strip
- Past actions: footprints, headphones, visiting a house, plus a small grey "yesterday" calendar; saw/found/heard/met/bought/ate/went/had icons; numbered sequence cards; morning/afternoon/evening skies
- Story: surprise, problem, suddenly, because, missed the bus
- Plans: tomorrow calendar, museum, cake, game on TV, test, invitation, picnic, concert, movie night, free/busy calendars, bus stop, train station, meeting-place map, near, in front of, early/late, weekend, plan, schedule, bring, prepare, decide, snacks
- Animals: parrot, owl, fish, rabbit, eagle, butterfly, dolphin, camel, polar bear, deer (+ Book 1 zoo animals); body parts with yellow circles
- Habitats and places: forest, ocean, desert, grassland, rainforest, the Arctic, habitat, mountain, waterfall, island, cave, volcano, beautiful, higher/deeper/wider
- Helping nature: recycle, reuse, save water, plant trees, pick up litter, protect, turn off the lights, litter
- No action poses for the characters (playing, cooking, climbing): face + picture used instead

## Book 4 Units 5 to 8 (My World, My Adventures)
Temporary flat drawings added to tools/b4_art.js (2026-12-20). Replace with real art when ready:
- Problems: broken pencil, missing book, wet bag, lost key, torn page, flat ball, flashlight that doesn't work
- Feelings and needs: thirsty, hungry, freezing, sore throat faces; snack, nap, warm drink
- Help tasks: reach the shelf, look for my glasses, hold the box, move the table, tie my shoes, of course (green tick)
- Solutions: look again, ask a friend, use another one, take a break, try again, be careful, lightbulb
- Transport: train, plane, taxi, subway, ferry, on foot
- Places: big city, countryside, castle, theme park
- Journey: ticket, map, buy a ticket, pack a bag, check a map, get on, get off, arrive, leave
- Trip: traveled, tried new food, enjoyed, exciting (roller coaster), souvenir, hotel
- Celebrations: New Year, festival, parade, sports day medal, family day, fireworks, celebrate, decorate, invite friends, balloons, presents, banner, checklist
- Opinions: best part star, funny, delicious, amazing, colorful, loud
- Retelling: beginning/later/end timelines, remember, favorite moment, photo album
- Adventure: adventure, explore, destination, activity grid, vote, choose signpost, flashlight, sunscreen, compass, sleeping bag, first aid kit, binoculars, don't forget note, bridge, path, shelter, slippery, cross the bridge, follow the path, planned a trip
- Still no action poses for the characters: face + picture used instead

## Books 5 to 8 (comic series, 2026-12-23)
- Word pictures are free Microsoft Fluent Emoji (MIT) in shared/crew/icons.js. Replace with Cleverspeak drawings if wanted.
- Comic panels reuse the crew faces and poses in shared/b5/ on simple drawn backgrounds. NEEDED: action poses (cooking, cycling, carrying, painting, presenting) and full comic scenes per unit.
- Mark's shirt in shared/b5/ still shows the real Arsenal badge. The new covers use a made-up badge; redraw the poses to match before selling the books.

## Demo classes (demo-5-7, demo-8-11, demo-12-13)
- Isla painting, plus Leo "reading" and Zoe "singing" shown as the happy pose next to a picture: real reading and singing poses would be clearer (level-check slides).
- MJ's dog, the pizza box, pizza slice and soccer goal in "Who Took the Pizza?" are simple drawings (tools/demo/demo-12-13.js), not in the comic art style.
