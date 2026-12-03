const promise = new Promise((resolve, reject) => {
	
	// This promise has 50% chance of being successful or resolved
	// If Math.random() > 0.5 then success=True
	// If Math.random() < 0.5 then success=False
	const success = Math.random() > 0.5;
	
	if (success){
		resolve('Operation successful');
	}else{
		reject('Operation failed');
	}
})

// Calling the promise
promise.then(response => console.log(response));
