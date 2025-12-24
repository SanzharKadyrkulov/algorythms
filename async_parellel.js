const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
const concurrency = 20;

async function processItem(item) {
	for (let i = 0; i < 1000000000; i++) {}
	return item;
}

async function asyncParallel(items, concurrency, callback) {
	// for (let i = 0; i < items.length; i += concurrency) {
	// 	const chunk = items.slice(i, i + concurrency);
	// 	await Promise.all(chunk.map((item) => processItem(item)));
	// 	console.log("iteration");
	// }

	let i = 0;
	(async function rec() {
		if (i >= items.length) {
			return;
		}

		const chunk = items.slice(i, i + concurrency);

		await Promise.all(chunk.map((item) => processItem(item).then(console.log)));

		console.log("chunk");

		i += concurrency;
		rec();
	})();
}

// slice
// Promise.all
// map

asyncParallel(array, concurrency);
