function isAnagram(str1, str2) {
  // Convert both strings to lowercase manually
  function toLowerCase(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
      let code = str.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        // A-Z
        result += String.fromCharCode(code + 32);
      } else {
        result += str[i];
      }
    }
    return result;
  }

  str1 = toLowerCase(str1);
  str2 = toLowerCase(str2);

  // Length check
  if (str1.length !== str2.length) return false;

  // Create frequency counters manually
  let count1 = {};
  let count2 = {};

  for (let i = 0; i < str1.length; i++) {
    let char1 = str1[i];
    let char2 = str2[i];

    count1[char1] = (count1[char1] || 0) + 1;
    count2[char2] = (count2[char2] || 0) + 1;
  }

  // Compare character counts
  for (let key in count1) {
    if (count1[key] !== count2[key]) {
      return false;
    }
  }

  return true;
}

// Test cases
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world")); // false
console.log(isAnagram("anagram", "nagaram")); // true
