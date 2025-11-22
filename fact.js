let n = 5;

function factorial(n) {
  let sum = 1;
  for (let i = 1; i <= n; i++) {
    sum *= i;
  }
  return sum;
}

let ft = factorial(n);

console.log(ft);
