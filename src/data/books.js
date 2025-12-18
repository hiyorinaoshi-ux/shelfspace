import fantasy1 from "../assets/books/fantasy1.jpg";
import fantasy2 from "../assets/books/fantasy2.jpg";
import romance1 from "../assets/books/romance1.jpg";
import action1 from "../assets/books/action1.jpg";

export const books = {
  Fantasy: [
    {
      id: 1,
      title: "The Dragon’s Path",
      author: "Daniel Abraham",
      price: "IDR 69,999",
      image: fantasy1,
    },
    {
      id: 2,
      title: "Mistborn",
      author: "Brandon Sanderson",
      price: "IDR 69,999",
      image: fantasy2,
    },
  ],

  Romance: [
    {
      id: 3,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      price: "IDR 69,999",
      image: romance1,
    },
  ],

  Action: [
    {
      id: 4,
      title: "The Bourne Identity",
      author: "Robert Ludlum",
      price: "IDR 69,999",
      image: action1,
    },
  ],
};