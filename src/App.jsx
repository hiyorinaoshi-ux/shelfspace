import { AnimatePresence, motion } from "framer-motion";
import { useState } from 'react';
import Home from './pages/Home';
import Product from './pages/Product';
import Gallery from './pages/HowToBuy';
import Contact from './pages/AboutUs';
import BottomNav from './components/BottomNav';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      <div className="mobile-container">
        <div className="page-content">
          <AnimatePresence mode="wait">
            {page === "home" && (
              <motion.div
                key="home"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Home setPage={setPage} />
              </motion.div>
            )}
            {page === "fantasy" && (
              <motion.div
                key="fantasy"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Product category="Fantasy" />
              </motion.div>
            )}
            {page === "romance" && (
              <motion.div
                key="romance"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Product category="Romance" />
              </motion.div>
            )}
            {page === "action" && (
              <motion.div
                key="action"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Product category="Action" />
              </motion.div>
            )}
            {page === "mystery" && (
              <motion.div
                key="mystery"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Product category="Mystery" />
              </motion.div>
            )}
            {page === "thriller" && (
              <motion.div
                key="thriller"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Product category="Thriller" />
              </motion.div>
            )}
            {page === "howtobuy" && (
              <motion.div
                key="howtobuy"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <HowtoBuy />
              </motion.div>
            )}
            {page === "aboutus" && (
              <motion.div
                key="aboutus"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AboutUs />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <BottomNav page={page} setPage={setPage} />
      </div>
    </div>
  );
}

export default App;