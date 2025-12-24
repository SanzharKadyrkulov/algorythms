//? Определить является ли строки анаграммой

var isAnagram = function (s, t) {
	if (s.length !== t.length) return false;
	const obj = {};
	for (let i of s) {
		if (i in obj) {
			obj[i]++;
		} else {
			obj[i] = 1;
		}
	}
	for (let i of t) {
		if (i in obj) {
			obj[i]--;
		}
	}
	let flag = true;
	for (let k in obj) {
		if (obj[k] != 0) {
			flag = false;
		}
	}
	return flag;
};

var isAnagram = function (s, t) {
	if (s.length !== t.length) return false;

	return s.split("").sort().join("") === t.split("").sort().join("");
};
