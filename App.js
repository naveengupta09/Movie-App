const searchForm = document.querySelector('.form');
const movieConatiner = document.querySelector('.movie-container');
const inputBox = document.querySelector('.inputBox');

// Function to Fetch movie details using OMBD API
const getMovieInfo = async(movie) =>{
    const myAPIKey = "*********";
    const url = `http://www.omdbapi.com/?apikey=${myAPIKey}&t=${movie}`;

    const response = await fetch(url);
    const data = await response.json();

    showMovieData(data);

}

// Function to show movie data on screen
const showMovieData = (data) =>{
    movieConatiner.innerHTML = "";
    // Use Destructuring assignment to extract properties data object
    const {Title, imbdRating, Genre, Released, Runtime, Actor, Plot, Poster} = data;

    const movieElement = document.createElement('div');
    movieElement.innerHTML = `
    <h2>${Title}</h2>
    <p><strong>Rating: &#11088;</strong>${imbdRating}</p>
    `;
    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(",").forEach(element => {
        const p = document.createElement('p');
        p.innerText = element;
        movieGenreElement.appendChild(p);
    });

    movieElement.appendChild(movieGenreElement);

    movieElement.innerHTML += `
    <p><strong>Released Date: </strong>${Released}</p>
    <p><strong>Duration: </strong>${Runtime}</p>
    <p><strong>Cast: </strong>${Actor}</p>
    <p><strong>Plot: </strong>${Plot}</p>
    `;

    movieConatiner.appendChild(movieElement);
}

// Adding event listener to search form
searchForm.addEventListener('submit', (e) =>{
    e.preventDefault();
    const movieName = inputBox.ariaValueMax.trim();
    if(movieName !== ''){
        getMovieInfo(movieName);
    }
});