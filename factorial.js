function fact(n) {
  let sum = 1;
  for (let i = 1; i <= n; i++) {
    sum = sum * i;
    
  }
  console.log(sum);
  return sum;
}
let n = 4;
fact(n);

// 4*3*2*1
