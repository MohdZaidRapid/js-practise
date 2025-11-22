function incrementOperators() {
  let count = 0;
  function incre() {
    count++;
    return count;
  }
  return incre;
}

let inc = incrementOperators();

console.log(inc());
console.log(inc());
console.log(inc());
console.log(inc());
