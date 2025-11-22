function outerFunction() {
  let outerVariable = "I am from outer function";

  function innerFunction() {
    console.log(outerVariable);
  }
  outerVariable = 100;

  return innerFunction;
}

const closureExample = outerFunction();
console.log(closureExample);
closureExample(); // Output: I am from outer function
// Rabbi innee limaa anzaltha ilaiya min hairin faqeer