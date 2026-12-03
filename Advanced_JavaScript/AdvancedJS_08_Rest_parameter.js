function greetings (type, ...names){
	
	// 'names' is an array
	// Printing a message for each value of the array
	names.forEach(name => console.log(`Hi! My name is ${name}. I am ${type}.`));
}

greetings('human', 'David Bowman', 'Frank Poole', 'Heywood Floyd');
greetings('android', 'HAL 9000');

/*
ALTERNATIVE:

	names = ['David Bowman', 'Frank Poole', 'Heywood Floyd']

	for (let i=0; i<names.length; i++){
		console.log(`Hi! My name is ${name}. I am ${type}.`)}
*/
