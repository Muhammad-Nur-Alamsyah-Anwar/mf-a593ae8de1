import { mkdirSync, writeFileSync } from "node:fs";

const line = "A week without water and you haven't even texted the tap. I'm starting to think you want me crunchy.";

if (line.length < 1 || line.length > 160) throw new Error("entry must be 1-160 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
