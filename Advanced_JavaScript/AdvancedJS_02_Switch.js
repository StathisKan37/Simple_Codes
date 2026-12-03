function movie (character){
	let message;
	
	switch (character) {
		case 'David Bowman':
			message = `My name is David Bowman.`;
			break;
		case 'HAL 9000':
			message = `My name is HAL 9000.`;
			break;
		case 'Frank Poole':
			message = `My name is Frank Poole.`;
			break;
		default:
			message = `Error. Not any character named ${character}.`;
	}
	
	return message;
}

console.log(movie('David Bowman'));
console.log(movie('HAL 9000'));
console.log(movie('Frank Poole'));
console.log(movie('Heywood Floyd'));
