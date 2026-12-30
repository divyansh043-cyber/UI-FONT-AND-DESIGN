# DESIGN: Pagdandi Hospital

A made-up hospital in Delhi. "Pagdandi" is Hindi for a footpath made by people walking.

Idea: hospitals paint coloured lines on the floor so people can find the right door. Here the line is the whole page: choose a department and the headline, the building, the walk, the timetable and the booking slip all take its colour.
Style: Isometric.
Signature: a cutaway hospital. Scrolling walks a figure from the gate to the counter, into the lift and on to the room. Floors lift away to show the one you are on.
Remixed: object = painted floor lines in a hospital with terrazzo, two-tone walls and file racks, in place of a car park. Layout = the building on top and the headline below it, written on the tape itself. Colour = apricot and bottle green, in place of clinic blue and teal.

--bg: #FFC9A3;
--surface: #FFFFFF;
--ink: #14302B;
--primary: #0C5C4C;
--on-primary: #FFFFFF;
--secondary: #8FCDB1;
--accent: #C9211E;

Lines: 1 red, 2 yellow, 3 pink, 4 blue, 5 green, 6 violet. Each also has a number and a name, so colour is never the only clue.
Fonts: Overpass, drawn from road signs, for everything / Anek Devanagari for Hindi, scale ratio 1.333
Edges: parts are cut from board, with a face, a lower side and a right side in three flat tones. Square corners. No red cross anywhere, because that emblem is protected by law.
Motion: no 3D library. One figure walks the line until you scroll. After that you move it. Parts used: loop, pause button.
Real facts: 112, and the sheet colours by day (Delhi government hospitals, 2025). Rooms, days, prices and visiting hours are samples.
Never: red for anything but an emergency; stock photos of doctors; advice about symptoms beyond "take the red line".
To make it a real hospital: edit the LINES list (names, rooms, days, prices, steps) and WARDS (visiting hours) in index.html, then remove the footer note.
Liked:
Disliked:
