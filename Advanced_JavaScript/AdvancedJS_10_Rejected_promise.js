try {
	// Trying to execute the code
	const response = await fetch('https://apis.scrimba.com/bored/api/activity');
	
	// response.ok is true for HTTP status codes 200-299
	if (response.ok){
		const data = await response.json();
		console.log(data);
	} else {
		throw new Error('There was a problem with the API');}
	
} catch(err) {
	// Executing the code on an error
	console.log(err);

} finally {
	// Executing the code at the end of the operation
	console.log('The operation completed.')
}

/*
ALTERNATIVE:

	fetch('https://apis.scrimba.com/bored/api/activity')
		.then(response => response.json())
		.then(data => console.log(data))
		.catch(err => {
			console.log(err);
		})
		.finally(() => console.log('The operation completed'))
*/ 
