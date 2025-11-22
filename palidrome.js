const a = "geeksskeeg";

function isPalindrome(arr) {
  console.log(arr.length);
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== arr[arr.length - i - 1]) {
      return false;
    }
  }
  return true;
}

console.log(isPalindrome(a));
