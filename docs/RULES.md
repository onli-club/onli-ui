# Design rules

The 25 rules every Onli screen keeps (Himanshu, 2026-12-28). The rules are general; **every value
here is Onli's own**, from `BRANDING.md` (the section is named beside it), the kit and the member app.
Read this page before drawing a screen. Where it gives a value the branding gives differently, the
branding is right and this page is to be corrected.

**What holds them**

| | How |
|---|---|
| Tokens | The Tailwind preset replaces the corner and shadow scales, so only ours exist. A class outside them draws nothing: `rounded-2xl` is a square corner. |
| `@onli/ui/rules` | `breaches(source, except)` reads class names and icon sizes and names what is off the scales. An app runs it over all its files in a test (`onli-creators/test/design-rules.test.ts`), with every exception named beside the sum it is. |
| `scripts/audit-page.js` | Pasted into the browser's console on a page, it finds what only a drawn page shows: a corner that does not follow the one around it, a highlight touching an edge, words too near one, starts that miss each other by a few pixels. Run it at a phone's width and a window's. |
| The eye | The rest. Hover every row and press every tab before calling a screen done. |

onli-creators is held to all of it since 2026-12-28. onli-app and onli-admin have no such test yet.

## Corners

1. **Each size of thing has its corner** (§11). Cards, and the rows in them, `xl` 24. Tiles, media
   and panels inside a card, menus and small dialogs `lg` 16. Text fields `md` 12. Thumbnails `sm` 8.
   Buttons, tags, chips, switches, searches and faces `full`.
2. **An inner corner follows the one around it**, by the space between them:

   | Around it | Space between | Inside |
   |---|---|---|
   | Card 24 | 14 or 8 | a row, 24: one of 48 is a pill (§26) |
   | Card 24 | 6 or 8 | a tile or a picture, 16 (§11.7) |
   | Menu 16 | 6 | a choice, 16 (§26) |
   | Tile or row | 8 and more | a thumbnail, 8 |

3. **Pills and circles are the brand, for what is pressed and for short states**: buttons, tags,
   chips, switches, searches, faces. Everything that holds other things (cards, tiles, fields, menus)
   has a corner of its own, so a page is never all pills.
4. **The same kind of thing has the same corner everywhere.** So a corner is written once, in the
   component, and a screen never sets its own.

## Spacing

5. **8, 12, 16, 20 and 24 first**; 2, 4, 6, 10 and 14 fit things together inside a component; 32, 40
   and 48 stand parts of a page apart (`spaces` in `src/tokens/shape.ts`). Above 48 only a page's own
   room, in whole 8s. A value that is a sum of these (a face of 40 and the 12 after it) is allowed,
   and named where it is written.
6. **Less inside a group than between groups.**

   | Between | |
   |---|---|
   | Rows in a card, choices in a menu | 2 (§26) |
   | An icon and its words | 4 beside 13px, 6 or 8 in a button |
   | A label and its field; buttons side by side | 8 |
   | A face or picture and its words; cards of one group | 12 |
   | Fields of a form; a picture and the words under it | 16 |
   | Parts of a page | 24, 16 on a phone |
   | A page's two columns | 40 |

7. **Words never sit against an edge.**

   | From | |
   |---|---|
   | A card's edge to its words | 20, at every width; 16 on a phone in posts, comments, notes and the composer |
   | A card's edge to a lit row | 14, and 6 round the face or round icon the row starts with, so both start under the card's title (§26) |
   | The same, for a row that starts with anything else | 8, and 12 to its words: the same 20 |
   | A menu's edge to a choice | 6, and 12 to its words |
   | A pictured card's edge to its picture | 8, and 20 to the words under it |
   | A phone's edge | 12 to a card; 16 to headings, switches and searches on the paper (§26) |

   No line runs between the rows of a card, or between figures side by side.
8. **No large empty areas.** A column with nothing to hold is not drawn, and an empty list says what
   goes in it and how to put it there.

## Alignment

9. **One left edge.** A card's title, words, icons, faces and buttons all start on it, and what ends
   a line ends on one right edge. A quiet button has 10 of its own at each side: hang those past the
   edge, so that its words line up. Two starts under 8 apart are a mistake.
10. **Icons are lucide's, one stroke weight**, 14, 16, 18, 20, 22, 24 or 28 (`iconSizes`; type an icon's
    size as `IconSize`): 14 beside 13px words, 16 in a button and for chevrons and ticks, 18 in a
    menu, a list and a round tile of 40, 20 alone, in an icon button and in the dock, 22 on a play
    button, 28 in an empty place's tile of 64.
11. **A level down is indented**, by the width of what stands before the words of the level above: a
    mark or a face and the 12 after it.
12. **Not everything is a card of the same size.** Equal cards are for things that are equal
    (courses). Otherwise the thing that matters is larger, and the rest are rows.

## Type

13. **Each part has one thing to look at first**: a page its title, a card its title or its figure.
    There are four headings and no others (§16): a page 28/34, 24/30 on a phone; a section on the
    paper 22/28; a card 20/26; a group's label 13/18, quiet. The one card about now may have a
    section's (§26). Someone's name in a list is 15px beside a face of 40.
14. **Bold is for names and titles.** What explains them is regular. Weights are families, never
    `font-bold`.
15. **Quieter words stay readable**: `ink-muted` at the least (5.7 to 1 on white), never `ink-faint`,
    never under 12px.
16. **Numbers that matter are large and in Nib Pro.** In a table they end on the same right edge as
    their heading, with `tabular-nums`. No figure is shown that is only two others subtracted.

## Colour

17. **No gradients and no glows.** Club Blue is an action, progress or where you are. The spectrum is
    what a member has earned, and is drawn by the kit.
18. **Not every icon has a coloured ground.** A plain icon in a list of links; a grey disc only where
    a face would stand among faces.
19. **No card inside a card, and no line where space will do.** White on paper is the edge. One blue
    frame a page.
20. **Shadows are the tokens'**: `pop` under what floats, `hover` under a tile that leads somewhere.
    No card has one at rest.
21. **Colour is never the only sign.** What is chosen has a tick, a weight or a filled shape as well;
    what is wrong or late says so in words.

## Onli itself

22. **No template pages.** A home page opens with what this person has to do next.
23. **The look follows the work.** The member app may play, with waves, badges and colour; the panels
    are quiet, and have none of it.
24. **Only what is real.** No made-up figures, names or features. What does not exist yet is left
    out.
25. **One brand.** The same type, words and movement everywhere. A switch slides from the choice it
    was on to the one it is on, also when the choice opens another page (`Segmented`'s `from`), and
    what is above it stays where it is. Nothing travels under reduced motion.
