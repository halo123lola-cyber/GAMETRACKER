import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';

// Importar componentes
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importar vistas
import BibliotecaJuegos from './views/BibliotecaJuegos';
import ListaResenas from './views/ListaResenas';
import EstadisticasPersonales from './views/EstadisticasPersonales';
import FormularioJuego from './views/FormularioJuego';
import FormularioResena from './views/FormularioResena';

// Variantes de animación para las transiciones de página
const pageVariants = {
    initial: { opacity: 0, x: '-100vw' },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: '100vw' },
};

const pageTransition = {
    type: 'tween',
    ease: 'easeOut',
    duration: 0.4,
};

function App() {
    const location = useLocation();
    const [isGameFormOpen, setIsGameFormOpen] = useState(false);
    const [editingGame, setEditingGame] = useState(null); // Para pasar datos de edición

    const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
    const [editingReview, setEditingReview] = useState(null); // Para pasar datos de edición de reseña
    const [gameToReviewId, setGameToReviewId] = useState(null); // Para cuando se abre el form desde un juego específico

    const openGameForm = (game = null) => {
        setEditingGame(game);
        setIsGameFormOpen(true);
    };

    const closeGameForm = () => {
        setIsGameFormOpen(false);
        setEditingGame(null);
    };

    const openReviewForm = (review = null, gameId = null) => {
        setEditingReview(review);
        setGameToReviewId(gameId);
        setIsReviewFormOpen(true);
    };

    const closeReviewForm = () => {
        setIsReviewFormOpen(false);
        setEditingReview(null);
        setGameToReviewId(null);
    };


    return (
        <div className="app-container">
            <Navbar />
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route
                        path="/"
                        element={
                            <motion.div
                                variants={pageVariants}
                                initial="initial"
                                animate="in"
                                exit="out"
                                transition={pageTransition}
                                className="page-wrapper"
                            >
                                <BibliotecaJuegos
                                    openGameForm={openGameForm}
                                    openReviewForm={openReviewForm} // Pasa también para agregar reseña desde la tarjeta
                                />
                            </motion.div>
                        }
                    />
                    <Route
                        path="/reviews"
                        element={
                            <motion.div
                                variants={pageVariants}
                                initial="initial"
                                animate="in"
                                exit="out"
                                transition={pageTransition}
                                className="page-wrapper"
                            >
                                <ListaResenas openReviewForm={openReviewForm} />
                            </motion.div>
                        }
                    />
                    <Route
                        path="/stats"
                        element={
                            <motion.div
                                variants={pageVariants}
                                initial="initial"
                                animate="in"
                                exit="out"
                                transition={pageTransition}
                                className="page-wrapper"
                            >
                                <EstadisticasPersonales />
                            </motion.div>
                        }
                    />
                </Routes>
            </AnimatePresence>
            <Footer />

            {/* Modales de formularios */}
            <FormularioJuego
                isOpen={isGameFormOpen}
                onClose={closeGameForm}
                gameData={editingGame}
            />
            <FormularioResena
                isOpen={isReviewFormOpen}
                onClose={closeReviewForm}
                reviewData={editingReview}
                gameIdToReview={gameToReviewId}
            />
        </div>
    );
}

export default App;