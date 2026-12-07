// One original GPS line, written deterministically to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only white space.
// The line below is a single line inside that limit, with no trailing newline added.
// Determinism: no input, no network, no clock and no randomness are used anywhere here.
// Every run writes exactly the same bytes to the same path.
// The line is spoken by the GPS unit itself, in its calm helpful navigation register.
// It opens with a plausible spoken instruction, then reframes being lost as a scenic route.
// The laugh comes from the situation and the machine's cheerful confidence, not from a
// generic technology joke and not from the well-worn recalculating gag.
// It lands on a first reading: instruction first, admission last, nothing explained.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "At the next junction, turn left and enjoy the scenic route, which is what I am calling the fact that I have lost us completely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
