import * as fs from "node:fs";
import * as path from "node:path";

// The Office One-Liner Open — one original joke about office life.
// Setup: an employee asks for something reasonable. Twist: the two
// people who can help each give him the other one's answer — IT hands
// out a lecture instead of hardware, the manager hands out hardware
// instead of money. Specific coworker voice, no stock meeting phrases.
const LINE =
  "I asked IT for a second monitor and got a lecture about gratitude; I asked my manager for a raise and got a second monitor.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
