var isPalindrome = function (s) {
	let i = 0;
	let j = s.length - 1;

	while (i < j) {
		if (s[i].toLowerCase() === s[i].toUpperCase() && isNaN(parseInt(s[i]))) {
			i += 1;
			continue;
		}
		if (s[j].toLowerCase() === s[j].toUpperCase() && isNaN(parseInt(s[j]))) {
			j -= 1;
			continue;
		}
		console.log(s[i], s[j]);
		if (s[i].toLowerCase() !== s[j].toLowerCase()) {
			return false;
		}
		i += 1;
		j -= 1;
	}
	return true;
};

console.log(isPalindrome("A man, a plan, a c909canal: Panama"));
