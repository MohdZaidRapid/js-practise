let n = "saippuakivikauppias";

function palindromeCheck(n) {
  for (let i = 0; i < n.length; i++) {
    if (n[i] !== n[n.length - i - 1]) {
      return false;
    }
  }
  return true;
}

let checking = palindromeCheck(n);
console.log(checking);
