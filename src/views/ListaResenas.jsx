import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import StarRating from '../components/StarRating';
import { fetchData } from '../api/api';

const ListaResenas = ({ openReviewForm }) => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadReviews = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchData('reviews'); // Endpoint para obtener todas las reseñas
            setReviews(data);
        } catch (err) {
            setError('Error al cargar las reseñas.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReviews();
    }, []);

    const handleDeleteReview = async (reviewId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta reseña?')) {
            try {
                await fetchData(`reviews/${reviewId}`, { method: 'DELETE' });
                loadReviews(); // Recargar la lista
                alert('Reseña eliminada con éxito.');
            } catch (err) {
                alert('Error al eliminar la reseña.');
                console.error(err);
            }
        }
    };

    if (loading) return <div className="loading-message">Cargando reseñas...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="reviews-container">
            <div className="reviews-header">
                <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Mis Reseñas
                </motion.h1>
                <motion.button
                    className="button primary"
                    onClick={() => openReviewForm()} // Abre el formulario para agregar reseña
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Escribir Nueva Reseña
                </motion.button>
            </div>

            {reviews.length === 0 ? (
                <p className="empty-state">Aún no has escrito ninguna reseña.</p>
            ) : (
                <div className="review-list">
                    {reviews.map((review) => (
                        <motion.div
                            key={review.id}
                            className="review-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            whileHover={{ scale: 1.02, boxShadow: '0 6px 15px rgba(0, 0, 0, 0.5)' }}
                        >
                            <img src={review.gameImageUrl || 'https://via.placeholder.com/80x100/1A1A2E/E0E0E0?text=Game'} alt={review.gameTitle} className="review-card-image" />
                            <div className="review-card-content">
                                <h3 className="review-card-game-title">{review.gameTitle}</h3>
                                <div className="review-card-rating">
                                    <StarRating rating={review.rating} displayOnly={true} />
                                </div>
                                <p className="review-card-text">{review.reviewText}</p>
                                <div className="review-card-actions">
                                    <motion.button
                                        className="button small edit-btn"
                                        onClick={() => openReviewForm(review)} // Pasa la reseña para edición
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        Editar
                                    </motion.button>
                                    <motion.button
                                        className="button small delete-btn"
                                        onClick={() => handleDeleteReview(review.id)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        Eliminar
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ListaResenas;