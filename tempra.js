// Example of let, var, and const

// var: function-scoped or globally-scoped
function varExample() {
    if (true) {
        var x = 10;
    }
    console.log(x); // 10
}
varExample();

// let: block-scoped
function letExample() {
    if (true) {
        let y = 20;
        console.log(y); // 20
    }
    // console.log(y); // ReferenceError: y is not defined
}
letExample();

// const: block-scoped and cannot be reassigned
function constExample() {
    const z = 30;
    console.log(z); // 30

    // z = 40; // TypeError: Assignment to constant variable.
}
constExample();