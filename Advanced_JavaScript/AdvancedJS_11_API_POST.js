try {
	
	// Sending a POST request to create a new post
	// Base URL: https://apis.scrimba.com/jsonplaceholder
	// Endpoint: /posts
	const response = await fetch('https://apis.scrimba.com/jsonplaceholder/posts',
		{
			// Informing the server we're sending data to create a resource
			method: 'POST',
			
			// The request body must be a string
			// Converting the JS object to JSON
			body: JSON.stringify({
				title: 'HAL 9000',
				body: 'This conversation can serve no purpose anymore.',
				userId: 2001
			}),
			// Informing the server the body we're sending is JSON
			headers: {'Content-Type': 'application/json'}
		});
	
	// If response is NOT ok, throw an error
	if (!response.ok){
		throw new Error('There was a problem with the api');
	}
	// If response is ok, print the data
	const data = await response.json();
	console.log(data);
// Print the error if you catch any
} catch(err) {
	console.log(err)}
