// function fib(numb) {
//   let num = [0, 1];
//   let n = 0;
//   for (let i = 2; i < numb; i++) {
//     n = num[n - 1] + num[n - 2];
//   }
//   return n;
// }

// let n = 10;
// console.log(fib(n));
function fib(numb) {
    if (numb <= 0) return 0;          // Base case for 0
    if (numb === 1) return 1;         // Base case for 1
  
    let num = [0, 1];                 // Starting Fibonacci sequence
    for (let i = 2; i <= numb; i++) { // Loop up to 'numb'
      num[i] = num[i - 1] + num[i - 2]; // Correctly calculate and store Fibonacci numbers
    }
    return num[numb];                 // Return the nth Fibonacci number
  }
  
  let n = 10;
  console.log(fib(n)); // Output: 55
  