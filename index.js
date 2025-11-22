const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("P1 SUCCESS");
  }, 300);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("P2 FAIL");
    // reject("P2 Failed");
  }, 1000);
});

const p3 = new Promise((resolve, reject) => {
  //   setTimeout(() => {
  //     resolve("P3 Success");
  //   }, 2000);
  setTimeout(() => {
    reject("P3 FAIL");
  }, 20);
});

// Promise.all([p1, p2, p3])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// Promise.allSettled([p1, p2, p3])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// Promise.race([p1, p2, p3]).then((res) => {
//   console.log(res);
// });

Promise.any([p1, p2, p3]).then((res) => {
  console.log(res);
});
