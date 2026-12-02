const movies = ["Inception", "Avatar", "Titanic", "Interstellar", "Joker"];

const ratings = [9, 7, 8, 10, 6];

function displayMovies() {
  for (let i = 0; i < movies.length; i++) {
    console.log(`Movie ${i + 1}: ${movies[i]}`);
  }
}

displayMovies();
