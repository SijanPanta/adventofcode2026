const fs = require("node:fs");

const input = fs.readFileSync("./data.txt", "utf8").trim().split("\n");
// console.log(input[1]);
let count = 0;

const addIn = (x) => {
  count += x;
};

for (let i = 0; i < input.length; i++) {
  let nOfQ=input[i].split("?").length - 1
  if ((nOfQ== input[i].length)||(nOfQ==input[i].length-1) ){
    // console.log("all ? in", input[i]);
    addIn(1)
    continue
  }

 console.log("remainig:",input[i])
}
// console.log(count)
