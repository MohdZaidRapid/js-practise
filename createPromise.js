const cart = ["shoes", "pants", "kurta"];

createOrder(cart)
  .then(function (orderId) {
    console.log(orderId);
    //   proceedToPayment(orderId);
  })
  .then(function () {
    proceedToPayment(orderId);
  })
  .then()
  .catch(function (err) {
    console.log(err.message);
  });

// ///////
function createOrder(cart) {
  const pr = new Promise(function (resolve, reject) {
    // createOrder
    // vaidateCart
    // orderId
    if (!validateCart(cart)) {
      const err = new Error("Cart is not valid");
      reject(err);
    }
    // logic for createOrder
    const orderId = "12345";
    if (orderId) {
      setTimeout(function () {
        resolve(orderId);
      }, 5000);
    }
  });

  return pr;
}

function proceedToPayment(orderId) {
  return new Promise(function (resolve, reject) {
    resolve("Payment successfull");
  });
}

function validateCart(cart) {
  return false;
}
