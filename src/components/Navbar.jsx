import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/gametracker-logo.svg'; // Asegúrate de tener un logo en assets

const Navbar = () => {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.2 }}
        >
            <div className="navbar-brand">
                <img src={logo} alt="GameTracker Logo" className="navbar-logo" />
                <span className="navbar-title">GameTracker</span>
            </div>
            <ul className="navbar-nav">
                <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Biblioteca
                    </NavLink>
                </motion.li>
                <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <NavLink to="/reviews" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Reseñas
                    </NavLink>
                </motion.li>
                <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <NavLink to="/stats" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Estadísticas
                    </NavLink>
                </motion.li>
            </ul>
        </motion.nav>
    );
};

export default Navbar;