var isPalindrome = function (s) {
	let i = 0;
	let j = s.length - 1;

	while (i < j) {
		if (s[i].toLowerCase() !== s[j].toLowerCase()) {
			return false;
		}
		i += 1;
		j -= 1;
	}
	return true;
};

// var longestPalindrome = function (s) {
// 	let start = 0;
// 	let end = s.length;
// 	let counter = 0;

// 	while (start !== end) {
// 		let subString = s.slice(start, end);
// 		if (isPalindrome(subString)) {
// 			return subString;
// 		} else {
// 			switch (counter) {
// 				case 0:
// 					start += 1;
// 					counter += 1;
// 					break;
// 				case 1:
// 					start -= 1;
// 					end -= 1;
// 					counter += 1;
// 					break;
// 				case 2:
// 					start += 1;
// 					counter = 0;
// 					break;
// 			}
// 		}
// 	}
// };

var longestPalindrome = function (s) {
	let answer = s[0];

	for (let i = 0; i < s.length - 1; i++) {
		for (let j = i + 1; j < s.length; j++) {
			let subString = s.slice(i, j);
			console.log(subString);
			if (isPalindrome(subString)) {
				answer = subString.length > answer.length ? subString : answer;
			}
		}
	}
	return answer;
};

let ans = longestPalindrome("a");

console.log(ans);
