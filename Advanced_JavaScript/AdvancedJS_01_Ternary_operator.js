function movie (character){
	
	const message = character=='David Bowman'?`Open the door HAL.`
		:character=='HAL 9000'?`I'm afraid I can't do that.`
		:character=='Frank Poole'?`I wouldn't see how we'd have any choice but disconnection.`
		:`Error. Not any character named ${character}.`;
	return message;
}

console.log(movie('David Bowman'));
console.log(movie('HAL 9000'));
console.log(movie('Frank Poole'));
console.log(movie('Heywood Floyd'));

/*
ALTERNATIVE:

	let message;
	
	if (character == 'David Bowman'){
		message = `Open the door HAL.`;
	}else if (character == 'HAL 9000'){
		message = `I'm afraid I can't do that.`;
	}else if (character == 'Frank Poole'){
		message = `I wouldn't see how we'd have any choice but disconnection.`;
	}else{
		message = `Error. Not any character named ${character}.`;
	}
	
	return message;
*/
