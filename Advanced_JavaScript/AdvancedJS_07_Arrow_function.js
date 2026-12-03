// Defining Arrow functions
const greetings_v1 = name => console.log(`Hi! My name is ${name}`);

const greetings_v2 = (name, type) => {
	console.log(`Hello there!`);
	console.log(`My name is ${name} and I am ${type}`);
}

greetings_v1('David Bowman');
greetings_v2('HAL 9000', 'android');

/*
ALTERNATIVE:

	function greetings_v1(name){
		console.log(`Hi! My name is ${name}`);
	}

	function greetings_v2(name, type){
		console.log(`Hello there!`);
		console.log(`My name is ${name} and I am ${type}`);
}
*/
