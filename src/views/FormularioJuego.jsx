import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from '../components/StarRating';
import { fetchData } from '../api/api';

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

const FormularioJuego = ({ isOpen, onClose, gameData }) => {
    const [formData, setFormData] = useState({
        title: '',
        genre: '',
        imageUrl: '',
        hoursPlayed: 0,
        isCompleted: false,
        rating: 0,
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            // Si hay datos de juego (modo edición), precarga el formulario
            setFormData(
                gameData
                    ? { ...gameData }
                    : {
                          title: '',
                          genre: '',
                          imageUrl: '',
                          hoursPlayed: 0,
                          isCompleted: false,
                          rating: 0,
                      }
            );
            setErrors({}); // Limpiar errores al abrir
        }
    }, [isOpen, gameData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleRatingChange = (newRating) => {
        setFormData((prev) => ({ ...prev, rating: newRating }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'El título es obligatorio.';
        if (!formData.genre.trim()) newErrors.genre = 'El género es obligatorio.';
        if (!formData.imageUrl.trim()) newErrors.imageUrl = 'La URL de la imagen es obligatoria.';
        // Podrías añadir más validaciones de URL, números, etc.
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            if (gameData && gameData.id) {
                // Editar juego (PUT)
                await fetchData(`games/${gameData.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(formData),
                });
                alert('Juego actualizado con éxito.');
            } else {
                // Agregar nuevo juego (POST)
                await fetchData('games', {
                    method: 'POST',
                    body: JSON.stringify(formData),
                });
                alert('Juego agregado con éxito.');
            }
            onClose(); // Cierra el modal y probablemente recarga los juegos en la vista padre
        } catch (err) {
            alert('Error al guardar el juego.');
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
                        <h2>{gameData ? 'Editar Juego' : 'Agregar Nuevo Juego'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="title">Título</label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Título del juego"
                                />
                                {errors.title && <p className="error-text">{errors.title}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="genre">Género</label>
                                <input
                                    type="text"
                                    id="genre"
                                    name="genre"
                                    value={formData.genre}
                                    onChange={handleChange}
                                    placeholder="Ej: RPG, Acción, Aventura"
                                />
                                {errors.genre && <p className="error-text">{errors.genre}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="imageUrl">Imagen/URL de Portada</label>
                                <input
                                    type="url"
                                    id="imageUrl"
                                    name="imageUrl"
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    placeholder="URL de la imagen de la portada"
                                />
                                {errors.imageUrl && <p className="error-text">{errors.imageUrl}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="hoursPlayed">Horas Jugadas</label>
                                <input
                                    type="number"
                                    id="hoursPlayed"
                                    name="hoursPlayed"
                                    value={formData.hoursPlayed}
                                    onChange={handleChange}
                                    min="0"
                                />
                            </div>
                            <div className="form-group form-group-checkbox">
                                <input
                                    type="checkbox"
                                    id="isCompleted"
                                    name="isCompleted"
                                    checked={formData.isCompleted}
                                    onChange={handleChange}
                                />
                                <label htmlFor="isCompleted">Marcar como Completado</label>
                            </div>
                            <div className="form-group">
                                <label>Puntuación</label>
                                <StarRating rating={formData.rating} onRatingChange={handleRatingChange} />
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

export default FormularioJuego;