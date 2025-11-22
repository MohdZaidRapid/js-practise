function b() {
  for (var i = 0; i < 5; i++) {
    setTimeout(() => {}, i * 1000);
  }
  console.log("Namaste Javascript");
}
b();
