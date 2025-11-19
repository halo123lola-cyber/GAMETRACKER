import React from 'react';
import { motion } from 'framer-motion';
import StarRating from './StarRating'; // Componente para mostrar/seleccionar estrellas

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
};

const TarjetaJuego = ({ game, index, onEdit, onDelete, onMarkCompleted }) => {
    const defaultCover = 'https://via.placeholder.com/250x350/1A1A2E/E0E0E0?text=No+Cover'; // Placeholder

    return (
        <motion.div
            className="game-card"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 0, 0, 0.7)' }}
        >
            <div className="game-card-image-container">
                <img src={game.imageUrl || defaultCover} alt={game.title} className="game-card-image" />
                {game.isCompleted && (
                    <div className="game-completed-badge">✓ Completado</div>
                )}
            </div>
            <div className="game-card-content">
                <h3 className="game-card-title">{game.title}</h3>
                <p className="game-card-genre">Género: {game.genre}</p>
                <p className="game-card-hours">Horas Jugadas: {game.hoursPlayed}h</p>
                <div className="game-card-rating">
                    <StarRating rating={game.rating} displayOnly={true} />
                </div>
                <div className="game-card-actions">
                    <motion.button
                        className="game-card-button edit-btn"
                        onClick={() => onEdit(game)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Editar
                    </motion.button>
                    <motion.button
                        className="game-card-button delete-btn"
                        onClick={() => onDelete(game.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Eliminar
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default TarjetaJuego;