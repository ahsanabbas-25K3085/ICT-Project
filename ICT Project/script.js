// RANDOM MOVIE GENERATOR
const movies = [
    "Inception",
    "Interstellar",
    "Avengers: Endgame",
    "Joker",
    "The Dark Knight",
    "Dune",
    "Spider-Man: No Way Home",
    "The Matrix"
];

function generateRandomMovie() {
    const random = movies[Math.floor(Math.random() * movies.length)];
    document.getElementById("randomMovieResult").innerText =
        "🎬 You should watch: " + random;
}

// GENRE FILTER FUNCTION
function filterMovies() {
    let selectedGenre = document.getElementById("genreFilter").value;
    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(movie => {
        if (selectedGenre === "all" || movie.dataset.genre === selectedGenre) {
            movie.style.display = "block";
        } else {
            movie.style.display = "none";
        }
    });
}

// SUGGEST MOVIE FORM
function submitForm(event) {
    event.preventDefault();

    const name = document.getElementById("movieName").value;
    const genre = document.getElementById("movieGenre").value;
    const message = document.getElementById("movieMsg").value;

    document.getElementById("formResponse").innerText =
        `Thanks! Your suggestion "${name}" (${genre}) has been submitted.`;

    // Reset form
    document.querySelector(".suggest-form").reset();
}
