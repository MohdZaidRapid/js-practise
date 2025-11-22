// const cart = ["shoes", "pants", "kurta"];

createOrder(cart, function (orderId) {
  proceedToPayments(orderId, function (paymentInfo) {
    showOrderSummary(paymentInfo, function () {
      updateWalletBalance();
    });
  });
});

const promise = createOrder(cart);

promise
  .then((orderId) => proceedToPayments(orderId))
  .then(function (paymentInfo) {
    return showOrderSummary(paymentInfo);
  })
  .then(function (paymentInfo) {
    return updateWalletBalance(paymentInfo);
  });

// Promise

// const githubAPI = "https://api.github.com/users/mohdzaid123";

// const user = fetch(githubAPI);
// console.log(user);

// user.then(function (user) {
//   console.log(user);
// });
