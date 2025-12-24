function throttle(fn, delay) {
	let timer;
	let lastCall = 0;

	return function (...args) {
		const currentTime = Date.now();

		if (currentTime - lastCall > delay) {
			lastCall = currentTime;
			fn.apply(this, args);
		} else {
			clearTimeout(timer);

			timer = setTimeout(() => {
				lastCall = currentTime;
				fn.apply(this, args);
			}, delay);
		}
	};
}

const func = throttle(() => console.log(5), 500);

func();
func();
func();
func();
func();
func();
func();
func();
