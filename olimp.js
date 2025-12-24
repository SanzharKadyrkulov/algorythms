// ! ===== Solution 1 ======
// ? Original
// function exceptOne(arr) {
// 	let j = 1;
// 	for (let i = 0; i < arr.length; i++) {
// 		if (j !== arr[i]) {
// 			console.log(j);
// 			break;
// 		}
// 		j += 1;
// 	}
// }

// exceptOne([1, 2, 3, 4, 5, 6, 7, 8, 10]);

// ? For platform
// var x = readline();
// var arr = readline().split(" ");
// var j = 1;
// for (let i = 0; i < arr.length; i++) {
// 	if (j !== arr[i]) {
// 		print(j);
// 		break;
// 	}
// 	j += 1;
// }

// ! ===== Solution 2 ======
// ? Original

// function longestRepetition(str) {
// 	if (str.length === 0) {
// 		console.log(0);
// 		return;
// 	}
// 	let longest = "";
// 	let chunk = "";
// 	for (let i = 0; i < str.length; i++) {
// 		if (i === 0) {
// 			if (str[i] === str[i + 1]) {
// 				chunk += str[i];
// 			}
// 		}
// 		if (i > 0) {
// 			if (str[i] === str[i - 1]) {
// 				chunk += str[i];
// 			}
// 			if (str[i] !== str[i - 1]) {
// 				chunk = str[i];
// 			}
// 			if (chunk.length > longest.length) {
// 				longest = chunk;
// 			}
// 		}
// 	}
// 	console.log(longest.length);
// }

// longestRepetition("bbbaaabaaaa");

// ? For platform
// const str = readline();

// if (str.length === 0) {
// 	print(0);
// }
// let longest = "";
// let chunk = "";
// for (let i = 0; i < str.length; i++) {
// 	if (i === 0) {
// 		if (str[i] === str[i + 1]) {
// 			chunk += str[i];
// 		}
// 	}
// 	if (i > 0) {
// 		if (str[i] === str[i - 1]) {
// 			chunk += str[i];
// 		}
// 		if (str[i] !== str[i - 1]) {
// 			chunk = str[i];
// 		}
// 		if (chunk.length > longest.length) {
// 			longest = chunk;
// 		}
// 	}
// }
// print(longest.length);

// ! ===== Solution 3 ======
// ? Original
// function programmingLang(arr) {
// 	let result = 0;

// 	for (let i = 0; i < arr.length; i++) {
// 		if (arr[i][1] === "+") {
// 			result += 1;
// 		} else {
// 			result -= 1;
// 		}
// 	}
// 	console.log(result);
// }

// programmingLang(["X++", "--X", "++X"]);

// ? For platform
// var length = readline();
// let result = 0;

// for (let i = 0; i < length; i++) {
// 	const line = readline();
// 	if (line[1] === "+") {
// 		result += 1;
// 	} else {
// 		result -= 1;
// 	}
// }
// print(result);

// ! ===== Solution 4 ======
// ? Original

// function calculateAll(n) {
// 	return (n * n * (n * n - 1)) / 2;
// }
// function calculateAttacks(n) {
// 	return 4 * (n - 2) * (n - 1);
// }

// function possiblePositions(num) {
// 	for (let i = 1; i <= num; i++) {
// 		console.log(calculateAll(i) - calculateAttacks(i));
// 	}
// }

// possiblePositions(8);

// ! ===== Solution 5 ======
// ? Original
// function highestOchko(arr) {
// 	let result = 0;
// 	while (arr.length) {
// 		const max = Math.max(...arr);
// 		const index = arr.indexOf(max);
// 		if (index === 0) {
// 			arr.splice(0, 2);
// 			result += max;
// 			continue;
// 		}

// 		if (index === arr.length - 1) {
// 			arr.splice(index - 1, 2);
// 			result += max;
// 			continue;
// 		}

// 		arr.splice(index - 1, 3);
// 		result += max;
// 		continue;
// 	}
// 	console.log(result);
// }

// highestOchko([1, 2, 1, 3, 2, 2, 2, 2, 3]);

// ? For platform
// let x = readline();
// let arr = readline().split(" ");

// let result = 0;

// while (arr.length) {
// 	const max = Math.max(...arr);
// 	const index = arr.indexOf(max);
// 	if (index === 0) {
// 		arr.splice(0, 2);
// 		result += max;
// 		continue;
// 	}

// 	if (index === arr.length - 1) {
// 		arr.splice(index - 1, 2);
// 		result += max;
// 		continue;
// 	}

// 	arr.splice(index - 1, 3);
// 	result += max;
// 	continue;
// }

// print(result);

// ! ===== Solution 6 ======
// ? Original
// function isPrime(number) {
// 	if (number === 1) {
// 		return false;
// 	} else if (number > 1) {
// 		for (let i = 2; i < number; i++) {
// 			if (number % i == 0) {
// 				return false;
// 			}
// 		}

// 		return true;
// 	}
// }

// function giveAnswer(num, first, second) {
// 	return `${num} = ${first} + ${second}`;
// }

// function findTwoPrimes(number) {
// 	let firstPrime = 2;
// 	while (firstPrime < number / 2) {
// 		let lasPrime = number - firstPrime;
// 		if (isPrime(firstPrime) && isPrime(lasPrime)) {
// 			return giveAnswer(number, firstPrime, lasPrime);
// 		}
// 		firstPrime += 1;
// 	}
// }

// function func6(arr) {
// 	return arr.map((item) => findTwoPrimes(item));
// }
// console.log(func6([8, 20, 42, 80]));

// ? For platform

// ! ===== Solution 7 ======
// ? Original

// function helpAizirek(n, k) {
// 	let arr = [1];
// 	for (let i = 2; i <= n; i++) {
// 		arr = [...arr, i, ...arr];
// 	}
// 	return arr[k - 1];
// }

// console.log(helpAizirek(3, 2));
