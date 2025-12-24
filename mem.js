// const fib = (n, memo = {}) => {
//   if (n in memo) return memo[n];
//   if (n <= 2) return 1;
//   let temp = fib(n - 1, memo) + fib(n - 2, memo);
//   memo[n] = temp;
//   return temp;
// };
// const fib2 = (n) => {
//   if (n <= 2) return 1;
//   return fib2(n - 1) + fib2(n - 2);
// };

// console.log(fib(1000));

function memoize(fn) {
	const map = new Map();
	return function (...args) {
		if (map.has(args)) {
			return map.get(args);
		} else {
			const res = fn(...args);
			console.log("hello");
			map.set(args, res);
			return res;
		}
	};
}

let func = memoize((a, b) => a + b);

// func(1, 2);
// func(1, 2);

let map = new Map();

map.set([1, 2].join(""), 3);

console.log(map.has([1, 2].join("")));
