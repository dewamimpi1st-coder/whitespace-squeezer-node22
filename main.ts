import * as fs from "node:fs";

const names = fs.readdirSync("/input");
let inputName = "";
for (const name of names) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
const data = fs.readFileSync("/input/" + inputName);
const out = Buffer.allocUnsafe(data.length);
let w = 0;
let lineStart = true;
let pendingSpace = false;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    pendingSpace = false;
    out[w++] = 10;
    lineStart = true;
  } else if (b === 32 || b === 9) {
    if (!lineStart) pendingSpace = true;
  } else {
    if (pendingSpace) {
      out[w++] = 32;
      pendingSpace = false;
    }
    lineStart = false;
    out[w++] = b;
  }
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + inputName.slice(0, -3) + ".out", out.subarray(0, w));
