// let str = "";
const str =
  "applebananacherryorangemangograpelemonkiwipineapplestrawberrywatermelonpeachpearplumfiglycheeguavaapricotblueberryraspberryblackberrycoconutpomegranatepapayamelonlimedatedragonfruitpassionfruitnectarinequincecranberrygooseberrycurrantmulberryelderberryjackfruitstarfruitkiwifruitlonganrambutanolivepersimmonboysenberrytamarindtangelougliberrybreadfruitcantaloupehazelnutwalnutchestnutalmond";

function countWords(str) {
  let words = {};
  for (let word of str) {
    if (words[word]) {
      words[word] += 1;
    } else {
      words[word] = 1;
    }
  }
  console.log(str.length);
  return words;
}

const wordCount = countWords(str);
console.log(wordCount);
