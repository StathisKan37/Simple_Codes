// Creating an object with 7 properties
const movie = {
	title: '2001 A space odyssey',
	year: 1969,
	genre: 'Space sci-fi',
	director: 'Stanley Kubrik',
	star: 'Keir Dullea',
	main: 'David Bowman',
	imdb: '8.3'
};

// Saving the properties of the object 'movie' in 7 variables
const {title, year, genre, director, star, main, imdb} = movie;

console.log(`My favourite movie is the ${genre}, ${title} of ${year}, directed by ${director}. Starting with ${star} as ${main} and IMDb rate ${imdb}.`);
