const series = [
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47,
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    rating: 9.2,
    seasons: 8,
    duration: 57,
    finished: true,
    actors: ["Emilia Clarke", "Kit Harington"],
    country: "USA"
  },
  {
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    rating: 8.7,
    seasons: 5,
    duration: 50,
    finished: false,
    actors: ["Millie Bobby Brown", "David Harbour"],
    country: "USA"
  },
  {
    title: "The Boys",
    year: 2019,
    genre: "Action",
    rating: 8.8,
    seasons: 4,
    duration: 55,
    finished: false,
    actors: ["Karl Urban", "Jack Quaid"],
    country: "USA"
  },
  {
    title: "Friends",
    year: 1994,
    genre: "Comedy",
    rating: 8.9,
    seasons: 10,
    duration: 22,
    finished: true,
    actors: ["Jennifer Aniston", "Courteney Cox"],
    country: "USA"
  },
  {
    title: "The Witcher",
    year: 2019,
    genre: "Fantasy",
    rating: 8.2,
    seasons: 3,
    duration: 60,
    finished: false,
    actors: ["Henry Cavill", "Anya Chalotra"],
    country: "Poland/USA"
  },
  {
    title: "Sherlock",
    year: 2010,
    genre: "Detective",
    rating: 9.1,
    seasons: 4,
    duration: 88,
    finished: true,
    actors: ["Benedict Cumberbatch", "Martin Freeman"],
    country: "UK"
  },
  {
    title: "The Office",
    year: 2005,
    genre: "Comedy",
    rating: 9.0,
    seasons: 9,
    duration: 22,
    finished: true,
    actors: ["Steve Carell", "John Krasinski"],
    country: "USA"
  },
  {
    title: "Peaky Blinders",
    year: 2013,
    genre: "Crime",
    rating: 8.8,
    seasons: 6,
    duration: 58,
    finished: true,
    actors: ["Cillian Murphy", "Paul Anderson"],
    country: "UK"
  },
  {
    title: "Loki",
    year: 2021,
    genre: "Fantasy",
    rating: 8.3,
    seasons: 2,
    duration: 52,
    finished: false,
    actors: ["Tom Hiddleston", "Owen Wilson"],
    country: "USA"
  }
];

// 1️⃣ Название и рейтинг
series.forEach(s => console.log(`${s.title} — рейтинг: ${s.rating}`));

// 2️⃣ Новый массив вида "Breaking Bad (2008) — 5 сезонов"
const formatted = series.map(s => `${s.title} (${s.year}) — ${s.seasons} сезонов`);
console.log("Форматированный массив:", formatted);

// 3️⃣ Сериалы, которые ещё не закончены
const unfinished = series.filter(s => !s.finished);
console.log("Ещё не законченные сериалы:", unfinished);

// 4️⃣ Первый сериал с более чем 5 сезонами
const moreThan5 = series.find(s => s.seasons > 5);
console.log("Первый сериал с более 5 сезонами:", moreThan5);

// 5️⃣ Есть ли сериал с рейтингом выше 9
const hasAbove9 = series.some(s => s.rating > 9);
console.log("Есть ли сериал с рейтингом > 9:", hasAbove9);

// 6️⃣ Все ли сериалы выпущены после 2000 года
const allAfter2000 = series.every(s => s.year > 2000);
console.log("Все ли после 2000 года:", allAfter2000);

// 7️⃣ Средний рейтинг всех сериалов
const avgRating = (series.reduce((sum, s) => sum + s.rating, 0) / series.length).toFixed(2);
console.log("Средний рейтинг:", avgRating);

// 8️⃣ Сортировка по рейтингу (от большего к меньшему)
const sorted = [...series].sort((a, b) => b.rating - a.rating);
console.log("Отсортированные по рейтингу:", sorted);
