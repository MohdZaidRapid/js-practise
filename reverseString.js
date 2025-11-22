let name1 = "lol";

function reverseStr(name) {
  let rvrStr = "";
  for (let i = name.length - 1; i >= 0; i--) {
    rvrStr += name[i];
  }
  return rvrStr;
}

let nm = reverseStr(name1);

console.log(nm);
