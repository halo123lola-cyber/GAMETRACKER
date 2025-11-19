import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from '../components/StarRating';
import { fetchData } from '../api/api';

// Variantes de animación para el modal (reutiliza las de FormularioJuego)
const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
};

const overlayVariants = {
    hidden: { opacity: 0, backdropFilter: 'blur(0px)' },
    visible: { opacity: 1, backdropFilter: 'blur(5px)', transition: { duration: 0.3 } },
    exit: { opacity: 0, backdropFilter: 'blur(0px)', transition: { duration: 0.2 } },
};

const FormularioResena = ({ isOpen, onClose, reviewData, gameIdToReview }) => {
    const [formData, setFormData] = useState({
        gameId: '',
        gameTitle: '', // Añadido para mostrar el título en el select
        rating: 0,
        reviewText: '',
    });
    const [errors, setErrors] = useState({});
    const [gamesList, setGamesList] = useState([]); // Para el select de juegos

    useEffect(() => {
        // Cargar la lista de juegos para el selector
        const loadGamesForSelect = async () => {
            try {
                const data = await fetchData('games');
                setGamesList(data);
            } catch (err) {
                console.error('Error al cargar juegos para el selector de reseña:', err);
            }
        };
        loadGamesForSelect();
    }, []);

    useEffect(() => {
        if (isOpen) {
            if (reviewData) {
                // Modo edición
                setFormData({ ...reviewData });
            } else if (gameIdToReview) {
                // Si se abre desde un juego específico
                const game = gamesList.find(g => g.id === gameIdToReview);
                setFormData({
                    gameId: gameIdToReview,
                    gameTitle: game ? game.title : '',
                    rating: 0,
                    reviewText: '',
                });
            } else {
                // Modo agregar nuevo, campos vacíos
                setFormData({ gameId: '', gameTitle: '', rating: 0, reviewText: '' });
            }
            setErrors({});
        }
    }, [isOpen, reviewData, gameIdToReview, gamesList]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'gameId') {
            const selectedGame = gamesList.find(game => game.id === value);
            setFormData((prev) => ({
                ...prev,
                gameId: value,
                gameTitle: selectedGame ? selectedGame.title : '',
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleRatingChange = (newRating) => {
        setFormData((prev) => ({ ...prev, rating: newRating }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.gameId) newErrors.gameId = 'Debes seleccionar un juego.';
        if (formData.rating === 0) newErrors.rating = 'La puntuación es obligatoria.';
        if (!formData.reviewText.trim()) newErrors.reviewText = 'El texto de la reseña es obligatorio.';
        if (formData.reviewText.trim().length < 10) newErrors.reviewText = 'La reseña debe tener al menos 10 caracteres.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            if (reviewData && reviewData.id) {
                // Editar reseña (PUT)
                await fetchData(`reviews/${reviewData.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(formData),
                });
                alert('Reseña actualizada con éxito.');
            } else {
                // Agregar nueva reseña (POST)
                await fetchData('reviews', {
                    method: 'POST',
                    body: JSON.stringify(formData),
                });
                alert('Reseña agregada con éxito.');
            }
            onClose(); // Cierra el modal y probablemente recarga las reseñas en la vista padre
        } catch (err) {
            alert('Error al guardar la reseña.');
            console.error(err);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    variants={overlayVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onClick={onClose}
                >
                    <motion.div
                        className="form-modal"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>{reviewData ? 'Editar Reseña' : 'Escribir Reseña'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="gameId">Juego</label>
                                <select
                                    id="gameId"
                                    name="gameId"
                                    value={formData.gameId}
                                    onChange={handleChange}
                                    disabled={!!reviewData || !!gameIdToReview} // No permite cambiar el juego al editar o si ya viene pre-seleccionado
                                >
                                    <option value="">Selecciona un juego</option>
                                    {gamesList.map((game) => (
                                        <option key={game.id} value={game.id}>
                                            {game.title}
                                        </option>
                                    ))}
                                </select>
                                {errors.gameId && <p className="error-text">{errors.gameId}</p>}
                            </div>
                            <div className="form-group">
                                <label>Puntuación</label>
                                <StarRating rating={formData.rating} onRatingChange={handleRatingChange} />
                                {errors.rating && <p className="error-text">{errors.rating}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="reviewText">Tu Reseña</label>
                                <textarea
                                    id="reviewText"
                                    name="reviewText"
                                    value={formData.reviewText}
                                    onChange={handleChange}
                                    placeholder="Escribe tu opinión sobre el juego..."
                                ></textarea>
                                {errors.reviewText && <p className="error-text">{errors.reviewText}</p>}
                            </div>
                            <div className="form-actions">
                                <motion.button
                                    type="button"
                                    className="button secondary"
                                    onClick={onClose}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Cancelar
                                </motion.button>
                                <motion.button
                                    type="submit"
                                    className="button primary"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Guardar
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FormularioResena;