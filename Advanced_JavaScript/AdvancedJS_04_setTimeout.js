function logAnswer(answer) {
	console.log(`The correct answer is: ${answer}`);
}

// Waiting 5 second to call the function logAnswer() with an argument
setTimeout(logAnswer, 5000, 'HAL 9000');

// Asking a question
console.log("Which character of '2001 A space odyssey', picks up a fault about the AE35 unit?");
