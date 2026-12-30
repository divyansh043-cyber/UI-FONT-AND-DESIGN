# Project ideas

Worked examples to learn the method from. For a new project, do not copy one of these. Follow the same path: real object, art tradition, one signature with a job.

## The user's own projects

### JanSeva AI: government services in twelve languages
- **Style:** Kolam, palette "Rice flour"
- **Idea:** every service is a kolam. Each step is a dot, the line moves as you finish steps, and it closes when the application is complete.
- **Signature:** the half-drawn line as the progress bar. People can see what is left without reading, which matters when twelve languages are in play.
- **3D:** `kolamLoop` on the landing page only. Forms use `kolamSteps` from `assets/kits/kolam-line.js`.
- **Type:** the Anek family, which covers nine Indian scripts and Latin. Add Noto for any script it lacks.
- **Watch:** slow phones, so the still frame must be good. Avoid colours that echo a political party.

### ParkShare: renting out parking spaces
- **Style:** Isometric, "Model town" by day and "City after dark" at night
- **Idea:** the city is the interface. Free bays carry a pin. Owners place their own driveway on the street like a game tile.
- **Signature:** the booking confirmation is your car pulling into the bay.
- **3D:** `isoTown`, changed so a real booking triggers the car.
- **Type:** Overpass, from road signs.
- **Watch:** the live map stays a normal, accurate map. The toy city is for landing, empty and success screens.

### NeuroLearn AI: adaptive learning for neurodiverse students
- **Style:** Paper cut, "Peach diorama"
- **Idea:** a lesson is a paper scene. Focus mode lifts layers away until only the current task is left.
- **Signature:** a layer slider from full scene to one sheet. It reduces distraction for real.
- **3D:** `paperLayers`, still by default, moving only if the student turns it on.
- **Watch:** let students choose font, spacing and motion. Do not decide from a diagnosis.

### LearnLens: learning diagnosis and rerouted study plans
- **Style:** Bauhaus, "Workshop"
- **Idea:** each concept is a tile. A weak concept sits at the wrong angle and turns into place once understood. A rerouted plan is the same tiles in a new order.
- **Signature:** the tile wall, where gaps in understanding are visible gaps in the pattern.
- **3D:** `quarterTurns` on the landing page.
- **Three modes:** normal shows the full wall, ADHD shows one tile at a time with motion off, dyslexic uses fewer tiles with larger type and wider spacing.

### ReferSure: checking medical referrals before they are sent
- **Style:** Swiss, "One red", which keeps the existing white, black and red
- **Idea:** a complete referral is a full black grid. Whatever is missing is the only red on the page.
- **Signature:** the red tile. Add the missing document and it turns black.
- **3D:** `oneOut`. Call `cue(1)` when the missing document arrives.
- **Watch:** red must mean "missing" and nothing else, so it never becomes decoration. Add a text label too.

### Paytm Resolve: AI agents that settle merchant payment issues
- **Style:** Blueprint, "Cyanotype"
- **Idea:** a disputed payment is a machine. Triage takes it apart, Resolver fixes the faulty part, Verifier puts it back together and signs the drawing.
- **Signature:** the audit trail as a drawing's revision table, with the confidence score in the title block.
- **3D:** `blueprintExplode`, opening while agents work and closing when the case does.
- **Watch:** it lives in Paytm's world, so use this for the agent workspace, not the merchant's payment screen.

### InsightHubs: student feedback for colleges
- **Style:** Gond, "Forest clearing"
- **Idea:** every response is one dash. As feedback comes in, an animal fills up.
- **Signature:** the filling animal as the response counter. A half-empty deer invites people to respond more than "48%" does.
- **3D:** `dotFish` on login and landing. Dashboards use the Gond kit, with bars made of dashes.
- **Watch:** do not let marks point to single students. Show the pattern only above a minimum group size.

### IPL powerplay predictor
- **Style:** Truck art, "Night haul"
- **Idea:** six overs, six painted wheels. Each wheel's petals fill with predicted runs.
- **Signature:** the wheel as a chart: petals for balls, size for runs.
- **3D:** `truckWheels`, with speed tied to the predicted run rate.
- **Watch:** give the numbers as text too, with the range, because a wheel alone is hard to read exactly.

**Already used:** MILEMARK is neobrutalist, so choose something else for the next project.

## Pairings by industry

| Industry | What everyone does | Try instead |
|---|---|---|
| Finance | Blue gradients, floating cards | Ajrakh: money as woven and printed trust. Or Blueprint for transparency |
| Health | Teal, smiling stock photos | Swiss with one meaningful colour. Or Jali for privacy |
| Education | Purple, cartoon mascots | Bauhaus tiles, Paper cut lessons, Kolam paths |
| Food delivery | Red and food photos | Truck art, or Risograph menus |
| Travel | Full-screen photo | Ukiyo-e layers of the real place. Or Jali windows |
| AI tools | Dark with a glowing orb | Blueprint showing the reasoning. Or Warli figures as agents |
| Real estate | White space, serif type | Isometric plot. Or Art deco for older city districts |
| Farming | Green leaves | Warli, or Gond crops filled by field data |
| Social and community | Avatars on gradients | Warli spiral. Or Madhubani panels for each group |
| Fitness | Black and neon | Risograph posters, or Truck art energy |
| Events and weddings | Gold script on white | Mandala with a petal for each guest |
| Developer tools | Terminal, dark mode | Blueprint light theme, or Pixel worlds for progress |
| E-commerce | White grid | Ajrakh for craft. Neobrutalism for small brands |
| Climate | Globe and leaf | Paper cut layers that change with the data |
| Repair and second-hand | "Good as new" white | Kintsugi: the repair shown in gold. Sashiko stitches for clothes |
| Hotels and spas | Beige photos, thin serif | Lai rot nam cabinet doors, or Rinpa gold screens |
| Museums and culture | Big photo, white page | Temple mural registers, or Vienna Secession squares |
| Music and nightlife | Black with neon | Psychedelic posters, Op art, Thai movie posters |
| Product launches | Gradient hero, three feature cards | Bento tiles sized by real use, Kinetic type, Constructivism |
| Cafés and small food | Cream and terracotta | Showa retro menus, Mid-century modern cut paper |
| News and publishing | A feed of cards | Editorial spreads, New Wave openers |
| Textiles and fashion | Model photos on white | Mudmee bands, Wagara patterns with their meanings |

## If you are stuck

1. List ten objects from the subject. Cross out the first three, because everyone thinks of those.
2. Pick one that **changes state**: opens, fills, folds, joins, ripens.
3. Make that change show something the user needs to know.
4. Find the art style that already draws such an object well.
