let num = 9;

function fib(num) {
    let numArry = [0, 1];
  for (let i = 2; i < num; i++) {
    numArry[i] = numArry[i - 1] + numArry[i - 2];
    console.log(numArry[i]);
  }
}

fib(num);
