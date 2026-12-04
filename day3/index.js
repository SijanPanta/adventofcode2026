const fs = require("node:fs");
const lines = fs.readFileSync("data.txt", "utf8").trim().split("\n");

const rows = lines.length;
const cols = lines[0].length;
const isHash = (r, c) =>
  r >= 0 && r < rows && c >= 0 && c < cols && lines[r][c] === "#";

const dis = (x1, y1, x2, y2) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
};
let arr = [];
let count = 0;
for (let r1 = 0; r1 < rows; r1++) {
  for (let c1 = 0; c1 < cols; c1++) {
    if (!isHash(r1, c1)) continue;
    arr.push([r1, c1]);
  }
}

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    let d = dis(arr[i][0], arr[i][1], arr[j][0], arr[j][1]);
    for (let k = j + 1; k < arr.length; k++) {
      let d2 = dis(arr[i][0], arr[i][1], arr[k][0], arr[k][1]);
      if (d !== d2) continue;
      for (let m = k + 1; m < arr.length; m++) {
        let d3 = dis(arr[k][0], arr[k][1], arr[m][0], arr[m][1]);
        if (d2 !== d3) continue;
        let d4 = dis(arr[j][0], arr[j][1], arr[m][0], arr[m][1]);
        if (d3 !== d4) continue;
        if (dis(arr[i][0], arr[i][1], arr[m][0], arr[m][1]) !== dis(arr[k][0], arr[k][1], arr[j][0], arr[j][1])) continue;
        count++;
      }
    }
  }
}


console.log("total squares:", count);
