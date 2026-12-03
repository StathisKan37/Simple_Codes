// Creating a Promise that randomly succeeds or fails
// 70% success
// 30% fail
function createPromise() {
	return new Promise((resolve, reject) => {
		const success = Math.random() > 0.3
		if (success){
			resolve("Operation successful!");
		} else {
			reject("Operation failed");
		}
	})
}

try{
	// Creating three independent promises
	const promise_1 = createPromise();
	const promise_2 = createPromise();
	const promise_3 = createPromise();
	
	// Promise.all waits for ALL promises to fulfill
	// If ANY promise rejects, Promise.all rejects immediately
	const result = await Promise.all([promise_1, promise_2, promise_3]);
	
	// Printing the result
	console.log(result);
} catch(err) {
	console.log(err);
}
