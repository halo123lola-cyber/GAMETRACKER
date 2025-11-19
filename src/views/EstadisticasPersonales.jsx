import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';
import StarRating from '../components/StarRating';
import { fetchData } from '../api/api';

const EstadisticasPersonales = () => {
    const [stats, setStats] = useState({
        totalHoursPlayed: 0,
        gamesCompleted: 0,
        averageRating: 0,
        genresCount: [], // Para un posible gráfico de géneros
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadStats = async () => {
        setLoading(true);
        setError(null);
        try {
            // Asumiendo un endpoint de API que devuelve todas las estadísticas
            const data = await fetchData('stats');
            setStats(data);
        } catch (err) {
            setError('Error al cargar las estadísticas.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStats();
    }, []);

    if (loading) return <div className="loading-message">Cargando estadísticas...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="stats-container">
            <div className="stats-header">
                <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Mis Estadísticas de Juegos
                </motion.h1>
                <motion.button
                    className="button primary"
                    onClick={loadStats} // Llama a la función para recargar estadísticas
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Refrescar Estadísticas
                </motion.button>
            </div>

            <div className="stats-grid">
                <motion.div
                    className="stat-card"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <p className="stat-card-label">Horas Jugadas Total</p>
                    <div className="stat-card-value">
                        <AnimatedCounter to={stats.totalHoursPlayed} suffix="h+" />
                    </div>
                </motion.div>

                <motion.div
                    className="stat-card"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <p className="stat-card-label">Juegos Completados</p>
                    <div className="stat-card-value">
                        <AnimatedCounter to={stats.gamesCompleted} />
                    </div>
                </motion.div>

                <motion.div
                    className="stat-card"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <p className="stat-card-label">Promedio de Puntuación</p>
                    <div className="stat-card-value small stat-card-rating">
                        <StarRating rating={stats.averageRating} displayOnly={true} />
                        <span className="average-text">{stats.averageRating.toFixed(1)}/5</span>
                    </div>
                </motion.div>
            </div>

            {/* Puedes agregar un componente de gráfico aquí si tienes datos para ello */}
            {stats.genresCount && stats.genresCount.length > 0 && (
                <motion.div
                    className="chart-container"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <h3>Géneros Más Jugados</h3>
                    {/* Aquí iría un componente de gráfico, por ejemplo, de barras */}
                    <p> (Gráfico de géneros pendiente de implementación con librería de gráficos) </p>
                    {/* Ejemplo simple de listado: */}
                    <ul>
                        {stats.genresCount.map((item, index) => (
                            <li key={index}>{item.genre}: {item.count} juegos</li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </div>
    );
};

export default EstadisticasPersonales;