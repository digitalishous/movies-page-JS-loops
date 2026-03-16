let movies = [
    "G - Zootopia 2",
    "PG - Paddington in Peru",
    "PG-13 - Superman",
    "PG-13 - Captain America: Brave New World",
    "R - Blade",
    "PG - Snow White",
    "PG - The Minecraft Movie",
    "PG-13 - Fantastic Four",
    "R - Mission: Impossible – Final Reckoning",
    "PG - Lilo & Stitch",
    "PG-13 - Tron: Ares",
    "PG - Smurfs Adventure",
    "R - Silent Night 2",
    "PG - Dog Man",
    "PG-13 - Thunderbolts",
    "R - The Last Assassin",
    "G - Toy Kingdom",
    "PG - Magic Forest",
    "PG-13 - Sky Warriors",
    "R - Midnight Hunters",
    "PG - The Great Zoo Escape",
    "PG-13 - Galactic Voyage",
    "R - Blood Moon Rising",
    "PG - Jungle Adventure",
    "PG - Ocean Friends",
    "PG-13 - Time Travelers",
    "R - Dark Streets",
    "G - Little Dragon",
    "PG - Princess of the Valley",
    "PG-13 - Robot Rebellion",
    "R - Crimson Justice",
    "PG - Secret Island",
    "PG - Space Camp Kids",
    "PG-13 - Meteor Strike",
    "R - Night Stalker",
    "G - Bunny’s Big Journey",
    "PG - The Hidden Castle",
    "PG-13 - Alien Encounter",
    "R - Deadly Game",
    "PG - Adventure Club",
    "PG - Arctic Rescue",
    "PG-13 - Future City",
    "R - Shadow Agent",
    "G - Teddy Bear Picnic",
    "PG - Pirate Treasure",
    "PG-13 - Storm Chasers",
    "R - Final Verdict",
    "PG - Dinosaur Valley",
    "PG - Magic School Trip",
    "PG-13 - Cosmic Battle"
];

movies.sort(); // alphabetically

// for (let i = 0; i < movies.length; i++) {
//     let movies = document.getElementById("all-movies");
//      }

//all elements that I have in html have to correspond to a variable in JS
let allMovies = document.getElementById("all-movies");
let rRated = document.getElementById("R-rated");
let pgRated = document.getElementById("PG");
let pg13Rated = document.getElementById("PG-13");

allMovies.innerHTML =
    `<option selected disabled>All Movies</option>` +
    movies //all movies are shown first, and are greyed out when opened
    .map(movie => `<option>${movie}</option>`) //creating (mapping out) new elements in html to show the movies in
    .join(""); //it combines all the cars into one single list

rRated.innerHTML =
    `<option selected disabled>R-Rated</option>` +
    movies
    .filter(movie => movie.startsWith("R -")) //shows all movies that start with "R -"
    .map(movie => `<option>${movie}</option>`)
    .join("")

pgRated.innerHTML =
    `<option selected disabled>PG</option>` +
    movies
    .filter(movie => movie.startsWith("PG -"))
    .map(movie => `<option>${movie}</option>`)
    .join("");

pg13Rated.innerHTML =
    `<option selected disabled>PG-13</option>` +
    movies
    .filter(movie => movie.startsWith("PG-13"))
    .map(movie => `<option>${movie}</option>`)
    .join("");


//LOGIC BEHIND IT (2 ways of looping... with .startsWith and using the index [0])

//  for (let i = 0; i < movies.length; i++) {

//         if (!movies[i].startsWith("R")) {
//               console.log(movies[i])};
              
//         }

//  for (let i = 0; i < movies.length; i++) {
//         if (movies[i][0] !== "R"){
//               console.log(movies[i])};
        

//   }


