export default function BottomNav({ page, setPage }) {
  return (
    <div className="bottom-nav">
      <button
        className={page === 'home' ? 'active' : ''}
        onClick={() => setPage('home')}
      >
        Home
      </button>

      <button
        className={page === 'product' ? 'active' : ''}
        onClick={() => setPage('product')}
      >
        Product
      </button>

      <button
        className={page === 'howtobuy' ? 'active' : ''}
        onClick={() => setPage('howtobuy')}
      >
        How to Buy
      </button>

      <button
        className={page === 'aboutus' ? 'active' : ''}
        onClick={() => setPage('aboutus')}
      >
        Contact
      </button>
    </div>
  );
}