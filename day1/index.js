const fs = require("node:fs");

const input = fs.readFileSync('./source.txt', 'utf8').trim();
const pattern = "roygbv";
let totalStep = 0;
let step = 0;
for (const letter of input) {
  let prevstep = letterComp(letter);
  addToStep(prevstep);
}

function letterComp(l) {
  console.log(step)
  let temp = step;
  for (let i = step; i < 100; i++) {
    if (i > 5) i = (i %6);
    console.log(l, i, pattern[i], step);
    if (l == pattern[i]) {
      addToStep(step-temp+1)
      step++
      return;
    }
    step++
  }
  return ;
}
function addToStep(x) {
  totalStep += x;
}
console.log(totalStep);
