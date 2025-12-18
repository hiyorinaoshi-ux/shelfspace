import { books } from "../data/books";
import BookCard from "../components/BookCard";

export default function Product() {
  return (
    <div className="product-page">
      {Object.entries(books).map(([category, categoryBooks]) => (
        <section key={category} className="category-section">
          <h2 className="section-title">
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </h2>

          <div className="book-grid">
            {categoryBooks.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                price={book.price}
                image={book.image}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}