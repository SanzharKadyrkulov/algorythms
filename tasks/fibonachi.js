function fib(num) {
	if (num <= 2) {
		return 1;
	}

	return fib(num - 1) + fib(num - 2);
}

const start = Date.now();

console.log(fib(44));

console.log(`${(Date.now() - start) / 1000}s`); //? 65.036s

//! Memoization

// function fib(num, memo = {}) {
// 	if (num <= 2) {
// 		return 1;
// 	}

// 	if (num in memo) {
// 		return memo[num];
// 	}
// 	const result = fib(num - 1, memo) + fib(num - 2, memo);

// 	memo[num] = result;

// 	return result;
// }

// const start = Date.now();

// console.log(fib(5));

// console.log(`${(Date.now() - start) / 1000}s`); //? 0.004s
