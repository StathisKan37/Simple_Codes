// Defining an asynchronous function
async function getSuggestion(){
	
	// Sending a GET request to the API endpoint
	// "await" pauses the function until the server responds
	// Base URL: https://apis.scrimba.com/bored/api
	// Endpoint: /activity
	const response = await fetch('https://apis.scrimba.com/bored/api/activity');
	
	// Parsing the response body from JSON into a JavaScript object
	const data = await response.json();
	
	// Logging the parsed data to the console
	console.log(data);
}

getSuggestion();
