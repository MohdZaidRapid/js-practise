const words = "aaannssndffngnngnhnhnnnjnjjhjhjhjh";
const count = {}; // Object to store frequencies

for (const char of words) {
  if (count[char]) {
    count[char]++;
  } else {
    count[char] = 1;
  }
}

console.log(count);
