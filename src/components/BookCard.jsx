export default function BookCard({ title, author, price, image }) {
  return (
    <div className="book-card">
      <img
        src={image}
        alt={title}
        className="book-cover"
        loading="lazy"
      />

      <div className="book-info">
        <h4>{title}</h4>
        <p>{author}</p>
        <span>{price}</span>
      </div>
    </div>
  );
}