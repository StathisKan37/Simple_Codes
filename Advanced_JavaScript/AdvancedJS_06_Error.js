function greetings(name){
	if (name){
		console.log(`Hello! my name is ${name}!`);
	}else{
		throw new Error('No username provided!');
		// 'throw' keyword stops the execution
	}
}

greetings('David Bowman');
greetings('Frank Poole');
greetings();
