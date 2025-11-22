function close() {
  let a = 10;
  function open() {
    // let a = 12;
    return a;
  }
  return open;
}

const c1 = close();

console.log(c1());
