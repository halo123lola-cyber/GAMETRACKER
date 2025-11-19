import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import TarjetaJuego from '../components/TarjetaJuego';
import { fetchData } from '../api/api'; // Importa tu función de API

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const BibliotecaJuegos = ({ openGameForm }) => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadGames = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchData('games'); // Endpoint para obtener todos los juegos
            setGames(data);
        } catch (err) {
            setError('Error al cargar los juegos.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadGames();
    }, []);

    const handleDeleteGame = async (gameId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este juego?')) {
            try {
                await fetchData(`games/${gameId}`, { method: 'DELETE' });
                loadGames(); // Recargar la lista de juegos
                alert('Juego eliminado con éxito.');
            } catch (err) {
                alert('Error al eliminar el juego.');
                console.error(err);
            }
        }
    };

    if (loading) return <div className="loading-message">Cargando biblioteca...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="library-container">
            <div className="library-header">
                <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Mi Biblioteca de Juegos
                </motion.h1>
                <motion.button
                    className="button primary"
                    onClick={() => openGameForm()} // Abre el formulario para agregar
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Agregar Nuevo Juego
                </motion.button>
            </div>

            {games.length === 0 ? (
                <p className="empty-state">Aún no tienes juegos en tu biblioteca. ¡Agrega uno!</p>
            ) : (
                <motion.div
                    className="games-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {games.map((game, index) => (
                        <TarjetaJuego
                            key={game.id}
                            game={game}
                            index={index}
                            onEdit={openGameForm} // Pasa la función para editar
                            onDelete={handleDeleteGame}
                        />
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default BibliotecaJuegos;