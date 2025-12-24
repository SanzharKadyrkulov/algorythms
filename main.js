// function func(a, b, c) {
// 	console.log(arguments);
// }

// func('hello', 'Sanzhar');

// for (let i = 0; i < 5; i++) {
//   console.log(i);
// }
// console.log(i);

const promise = new Promise((res, _rej) => res(5));
const promise2 = new Promise((res, _rej) => res(2));

promise
  .then((res) => {
    console.log(res);
    return promise2;
  })
  .then(console.log);
