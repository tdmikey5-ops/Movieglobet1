export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  duration: string;
  genre: string[];
  director: string;
  description: string;
  poster: string;
  backdrop: string;
  cast: string[];
}

export const featuredMovie: Movie = {
  id: 1,
  title: "Inception",
  year: 2010,
  rating: 8.8,
  duration: "2h 28m",
  genre: ["Sci-Fi", "Action", "Thriller"],
  director: "Christopher Nolan",
  description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
  poster: "https://image.tmdb.org/t/p/w500/9gk7admal4zl67YRxIo2sR2KkAF.jpg",
  backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
  cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"]
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    duration: "2h 28m",
    genre: ["Sci-Fi", "Action", "Thriller"],
    director: "Christopher Nolan",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://image.tmdb.org/t/p/w500/9gk7admal4zl67YRxIo2sR2KkAF.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"]
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    duration: "2h 32m",
    genre: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"]
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    duration: "2h 49m",
    genre: ["Adventure", "Drama", "Sci-Fi"],
    director: "Christopher Nolan",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"]
  },
  {
    id: 4,
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    duration: "2h 34m",
    genre: ["Crime", "Drama"],
    director: "Quentin Tarantino",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/suaEOtk1916guXlVTckbvQr2451.jpg",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"]
  },
  {
    id: 5,
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    duration: "2h 19m",
    genre: ["Drama"],
    director: "David Fincher",
    description: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.",
    poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
    cast: ["Brad Pitt", "Edward Norton", "Meat Loaf", "Zach Grenier"]
  },
  {
    id: 6,
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    duration: "2h 22m",
    genre: ["Drama", "Romance"],
    director: "Robert Zemeckis",
    description: "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.",
    poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/qdIMHd4sEfJSckfVJfKQvisL02a.jpg",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"]
  },
  {
    id: 7,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    duration: "2h 16m",
    genre: ["Action", "Sci-Fi"],
    director: "Lana Wachowski, Lilly Wachowski",
    description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/l4QHerTSbMI7qgvxYnMSqdbeqza.jpg",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"]
  },
  {
    id: 8,
    title: "Goodfellas",
    year: 1990,
    rating: 8.7,
    duration: "2h 26m",
    genre: ["Biography", "Crime", "Drama"],
    director: "Martin Scorsese",
    description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito in the Italian-American crime syndicate.",
    poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/sw7mordbZxgITU8GNFJldNw9MS.jpg",
    cast: ["Robert De Niro", "Ray Liotta", "Joe Pesci", "Lorraine Bracco"]
  },
  {
    id: 9,
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    duration: "2h 55m",
    genre: ["Crime", "Drama"],
    director: "Francis Ford Coppola",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
    cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton"]
  },
  {
    id: 10,
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.6,
    duration: "2h 46m",
    genre: ["Sci-Fi", "Adventure"],
    director: "Denis Villeneuve",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem"]
  },
  {
    id: 11,
    title: "Blade Runner 2049",
    year: 2017,
    rating: 8.0,
    duration: "2h 44m",
    genre: ["Sci-Fi", "Drama", "Action"],
    director: "Denis Villeneuve",
    description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/ilRyASD8yqsyntqmA666bO7U6S1.jpg",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas", "Sylvia Hoeks"]
  },
  {
    id: 12,
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    rating: 8.6,
    duration: "2h 20m",
    genre: ["Animation", "Action", "Adventure"],
    director: "Joaquim Dos Santos",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Brian Tyree Henry", "Luna Lauren Velez"]
  }
];
