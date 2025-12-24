const sleep = (ms) => new Promise((res, _rej) => setTimeout(res, ms));

const fetch1 = () => sleep(800).then(() => 11);

const fetch2 = () =>
  sleep(500).then(() => {
    // throw new Error('hello');
    return 22;
  });

function runInParallel(fetch1, fetch2) {
  return promiseAll([fetch1(), fetch2()]);
}

function promiseAll(promises) {
  return new Promise((resolve, rej) => {
    const results = [];
    let count = 0;

    promises.forEach((promise, index) => {
      promise
        .then((result) => {
          results[index] = result;
          count++;
          if (count === promises.length) {
            resolve(results);
          }
        })
        .catch((err) => rej(err));
    });
  });
}

runInParallel(fetch1, fetch2).then(console.log).catch(console.error);
