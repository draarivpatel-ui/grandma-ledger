# Two-Crayon Kitchen & Bill Book Devpost submission

## Elevator pitch

Two-Crayon Kitchen & Bill Book is an offline family ledger that scales recipes in exact kitchen fractions, settles shared grocery slips down to the penny, and turns medicine, plant, and pantry reminders into one printable weekly card. It does all of that in two colors, with no libraries, no account, and plain English.

## Links

- Live demo: [https://aariv.xyz/grandma-ledger/](https://aariv.xyz/grandma-ledger/)
- Repository: [https://github.com/draarivpatel-ui/grandma-ledger](https://github.com/draarivpatel-ui/grandma-ledger)

## 60-second judge demo script

**One click, 30 seconds.** The problem statement sits at the top of the page: families still scale recipes in their heads, split grocery slips on the back of an envelope and keep medicine times on a fridge note, because the usual helpers want an account, a connection and a taste for computer words. Under it, press **Run 30s Judge Demo** once. The **Live proof** card fills in one move every five seconds, and every line is worked out by the book's own engine on the book as it stands on the page, not read from a prepared list:

1. **Scale the recipe.** The live factor, the first ingredient before and after, and how many amounts were rounded to a measure a cook can pour.
2. **Same batter, different pan.** The two pans on the page, the factor that keeps the batter the same depth, and how deep it sits if the recipe is left as written.
3. **Split the grocery slips.** The slip count and total in whole cents, the first handoffs, and the book's fewest handoffs set against the plain greedy way.
4. **Keep the week on one card.** The number of boxes to tick across seven days, the busiest day, and any repeats left off.
5. **Stamp the numbers.** The stamp of the book right now, and the different stamp one moved penny produces.
6. **The book checks itself.** How many of the book's own live checks pass on this page at that moment, naming the first to fail if any.

The card ends with a verdict, **Kept** or **Not yet**, computed from those six moves. A second press on the button jumps straight to the verdict. The card is a polite live region, so a screen reader hears each move as it lands. The manual walk-through below covers the same ground for anyone who wants to drive the page by hand.

1. **0 to 10 seconds, the promise:** Open the live demo. Point to the two-crayon page and the banana bread sample, where flour is shown as about 2 2/3 cups with exactly 2 5/8 cups underneath. The promise is exact math that still reads like a kitchen note.
2. **10 to 22 seconds, scale a recipe:** In **Scale the family recipe**, the sample starts with **Everything times 1 1/2, 6 people instead of 4.** Change **Cooking for (people)** from 6 to 8. The readout becomes **Everything times 2, 8 people instead of 4**, and the flour line becomes 3 1/2 cups.
3. **22 to 30 seconds, use the pan answer:** In **Same batter, different pan**, the sample compares a 9 by 5 rectangle with an 8 by 8 square. Click **Use this scale for the recipe above**; the recipe readout changes to **Everything times 1 3/8, from the new pan.**
4. **30 to 40 seconds, split a slip:** In **Split the grocery slip**, the house is Alma, Ben, and Cora. Enter `Milk` in **What was it for** and `$12.50` in **How much**, then click **Add this slip**. The slip list gains Milk, the handoff diagram updates, and the ledger total becomes $190.35.
5. **40 to 48 seconds, make the care card:** In **Keep the week on one card**, type `Fish oil` in **Name** and click **Add to the card**. It appears both in **On the card** and in **The week at a glance** beside the sample medicine, plant, and pantry entries.
6. **48 to 60 seconds, prove it:** Open **Kitchen & slip checkup**. Click **Change one penny to test** and the stamp line changes with **one penny moved**; click again to restore it. Finish with **Run all book checks**, where the page reports that every live check passed.

## Inspiration

The project came from the paper artifacts that families actually use: recipe cards, grocery slips, refrigerator schedules, and handwritten notes about who owes whom. Many digital tools solve these problems by asking for accounts, internet access, or comfort with technical language. This project asks whether a small web page can feel closer to a dependable paper book while still doing exact arithmetic.

## What it does

The recipe scaler reads one ingredient per line, parses whole numbers, fractions, mixed numbers, and decimals, converts common kitchen measures, scales by servings or pan size, and rounds only to measures a cook can pour. Rounded values are marked as approximate with the exact amount underneath. Pan comparisons use area and batter depth, with visual diagrams and practical advice.

The bill book keeps whole cents exact, rotates leftover cents fairly, and searches for the fewest handoffs that settle a household. The care card organizes medicine, plants, and pantry checks across morning, noon, evening, and Sunday. The checkup bench compares batch sizes, pans, and settlement strategies; exports numbers, spreadsheet, and note files with one shared SHA-256 stamp; and can copy a link carrying the current book state.

## How we built it

The project is plain HTML, CSS, and JavaScript with empty dependency lists. The math engine uses exact integer fractions for recipe scaling and cents for money. Pan areas, settlement grouping, care scheduling, share-link packing, canonical serialization, and a hand-written SHA-256 implementation are all in the repository. Fonts are bundled locally, and a small service worker saves the file set for offline use. The design uses warm cream paper and deep blue ink, with tints made by thinning that ink.

## Challenges

Exactness was the central challenge. Decimal floating-point output is unacceptable for kitchen fractions and household money, so calculations needed exact fraction and cent representations. Fewest-handoff settlement is also more than simple greedy matching because separate groups can settle inside themselves. The two-color constraint required careful use of alpha, pattern, line weight, and spacing instead of extra colors. Finally, the project had to keep its language plain while still exposing serious verification.

## Accomplishments

- The project has no runtime dependencies, no build step, and no package lock file.
- The documented suite contains 503 tests across the engine, page smoke tests, and checkup bench.
- The documented planted-defect audit catches all 96 possible mutations in the math engine.
- The page reads its own files and runs live checks for the two-color, offline, no-library, and plain-English promises.
- A one-button 30 second judge demo sits above the fold. It drives the same engine and checkup bench as the rest of the page and reports real computed amounts, handoffs, the stamp, and the live check count in a polite live region, with a verdict that changes if the book on the page changes.
- Recipes, bills, care items, share links, exports, and the checkup bench all work in one static page.
- The service worker keeps the font, icon, style, script, and page files available after the first visit.

## What we learned

Constraint-driven design can make a product clearer rather than smaller. The two-color rule forced visual hierarchy through typography and pattern. The no-jargon rule exposed how often interface copy hides behind technical words. Exact arithmetic also taught us that friendly output should be a presentation layer over rigorous math, not a substitute for it.

## What's next

Next steps are real phone installation and paper-print testing, more metric measures, additional pan shapes, household usability feedback, and clearer separation between the reference ledger and any future program-compliant project. The repository itself is intentionally presented as an open-source reference build, not as an official Help Grandma Out entry.

## AI assistance disclosure

AI-assisted coding and documentation support was used as an implementation aid. The author remains responsible for the design, validation, and submission text. The finished book does not call an external AI service at runtime. Anyone considering use of this repository under a program with AI-use or hour-logging rules should read `NOTES.md` and confirm eligibility with the program organizers before entering it.

## Local verification

Canonical test command:

```sh
npm test
```

Local static server command:

```sh
python3 -m http.server 8080
```

The same server command is exposed as `npm run serve`. No `npm install` step is required because the dependency lists are empty.
