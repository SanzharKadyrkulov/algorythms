function factorial() {
  let number = 0;
  let result = 1;
  return function () {
    number++;
    result = number * result;
    return result;
  };
}

const nextFactorial = factorial();

console.log(nextFactorial());
console.log(nextFactorial());
console.log(nextFactorial());
console.log(nextFactorial());
console.log(nextFactorial());
