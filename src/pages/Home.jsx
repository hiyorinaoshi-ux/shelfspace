import { motion } from "framer-motion";

export default function Home({ setPage }) {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <h1 className="brand-title">ShelfSpace.</h1>
        <p className="brand-tagline">One shelf. Infinite space.</p>
      </div>

      {/* CATEGORY SECTION */}
      <h2 className="section-title">Browse Categories</h2>

      <div className="category-list">
        <motion.div
          className="category-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setPage("fantasy")}
        >
          Fantasy
        </motion.div>

        <motion.div
          className="category-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setPage("romance")}
        >
          Romance
        </motion.div>

        <motion.div
          className="category-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setPage("action")}
        >
          Action
        </motion.div>

        <motion.div
          className="category-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setPage("mystery")}
        >
          Mystery
        </motion.div>

        <motion.div
          className="category-card"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setPage("thriller")}
        >
          Thriller
        </motion.div>
      </div>
    </div>
  );
}
