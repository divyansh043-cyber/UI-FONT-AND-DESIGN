# Agent 7: Critic

**Job:** try to reject the design. Look at screenshots, not at the code or at your own intentions.

```
npm i playwright-core        # once, in a scratch folder, not in the user's project
node path/to/scripts/shoot.mjs page.html
```

It takes pictures at 390px and 1440px at several moments, with reduced motion and with 3D blocked. It also measures what you would otherwise only believe: sideways scroll, small touch targets, missing focus rings, missing names, script errors. Fix those first, then open the pictures and go through the list. If it cannot run, say so, and say which checks were not done.

## Is it unique?

1. **Swap test:** with a rival's logo on it, does something feel wrong? It should.
2. **Memory test:** name the one thing a visitor would describe to a friend. If you need two sentences, there isn't one.
3. **Meaning test:** can you say why this art belongs to this product?
4. **Sticker test:** cover the background. Do the buttons, cards and tables still belong to this style? If they could be from any template, go back to agent 5.
5. **Cliché check:** compare with "Avoid the generated look" in `SKILL.md`. One match needs a reason. Two or more means go back to agent 2.
6. **Repeat check:** is it different from the user's last projects? Is the `Remixed` line in `DESIGN.md` filled in?

## Does it work?

7. **Squint test:** blurred or in grey, is the main action still obvious?
8. **Five seconds:** would a new visitor know what this is and what to do?
9. **Quiet zone:** no text over moving or busy art, at either width, at any moment of the loop.
10. **Phone:** nothing overflows, and the art does not push the main action off the first screen.
11. **Palette:** `check_palette.py` passes, and every warning has been dealt with.
12. **Keyboard:** Tab reaches everything in a sensible order, and focus is always visible.
13. **Motion:** the pause button works, and reduced motion shows a good still frame.
14. **States:** empty, loading and error screens exist and keep the style.

## Is it respectful?

15. Tradition named correctly and credited. No deities or sacred diagrams used as decoration. No pile of mixed "ethnic" patterns.

## Take one thing away

Find the weakest decoration on the page and remove it. If the page is better or the same, leave it out.

## Report

Fix what you can, look again, and stop after two rounds. Then tell the user, briefly:

- what was fixed, only if they would notice it
- anything still weak, plainly
- one choice they may want to make differently

Do not give the design a score or praise it. You made it, so your verdict is worth little.

## The user is the final critic

Ask one question: what would they keep, and what bothers them? Write the answer in their own words on the `Liked` and `Disliked` lines of `DESIGN.md`, and in saved notes if you have a place for them. Agent 1 reads those lines next time. This is how the second project gets better than the first.
