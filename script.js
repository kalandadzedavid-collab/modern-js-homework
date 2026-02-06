const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((book) => {
    return book.id === id;
  });
}

const allBooks = getBooks();
allBooks;
const book = getBook(1);
book;

function getAllAuthors(books) {
  return books.map((books) => {
    return books.author;
  });
}

console.log(getAllAuthors(allBooks));

function getBooksCount(books) {
  return books.length;
}

console.log(getBooksCount(allBooks));

function printBookInfo({ title, author, pages }) {
  return { title, author, pages };
}

console.log(printBookInfo(book));

const { title, author, pages } = book;

title;
author;
pages;

const { genres } = book;

const newGenres = [...genres, "classic"];
newGenres;

let newPages = { ...book, pages: 999 };
newPages;

let genres1 = ["adventure", "scifi"];
let genres2 = ["drama"];

let genresCombined = [...genres1, ...genres2];
genresCombined;

let copyBooks = [...data, "new book"];
copyBooks;

const bookTitles = allBooks.map(({ title }) => {
  return { title };
});

bookTitles;

let titlePagesArray = [title, pages];
titlePagesArray;

let titlesUppercase = allBooks.map(({ title }) => {
  return title.toUpperCase();
});

titlesUppercase;

let booksUnder500 = allBooks.filter(({ pages }) => {
  return pages < 500;
});

booksUnder500;

let hasMovie = allBooks.filter(({ hasMovieAdaptation }) => {
  return hasMovieAdaptation == true;
});

hasMovie;

let fantasyBooks = allBooks.filter(({ genres }) => {
  return genres.includes("fantasy");
});

fantasyBooks;

let oldBooks = allBooks.filter(({ publicationDate }) => {
  let year = publicationDate.split("-");
  return year[0] < 1970;
});

oldBooks;

let movieTitlesOnly = allBooks
  .filter(({ hasMovieAdaptation }) => {
    return hasMovieAdaptation == true;
  })
  .map(({ title }) => {
    return title;
  });

movieTitlesOnly;

let authorOfFantasy = allBooks
  .filter(({ genres }) => {
    return genres.includes("fantasy");
  })
  .map(({ author }) => {
    return author;
  });

authorOfFantasy;

let ratingHigher = allBooks
  .filter(({ reviews }) => {
    return reviews.goodreads.rating > 4.4;
  })
  .map(({ title }) => {
    return title;
  });

ratingHigher;

let noTranslation = allBooks
  .filter(({ translations }) => {
    return Object.keys(translations).length === 0;
  })
  .map(({ title }) => {
    return title;
  });

noTranslation;

let sortAscension = allBooks
  .map(({ pages }) => {
    return pages;
  })
  .sort((a, b) => {
    return a - b;
  });

sortAscension;

let sortDescension = allBooks
  .map(({ pages }) => {
    return pages;
  })
  .sort((a, b) => {
    return b - a;
  });

sortDescension;


let sortByDate = allBooks.map(({publicationDate}) => {
  return publicationDate.split("-")[0]
}).sort((a, b) => {
    return a - b;
  });

sortByDate

let sortByRating = allBooks.map(({reviews}) => {
  return reviews.goodreads.rating
}).sort((a, b) => {
    return b - a;
  });

sortByRating