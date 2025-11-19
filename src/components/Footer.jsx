import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <motion.footer
            className="footer"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.3 }}
        >
            <p>&copy; {new Date().getFullYear()} GameTracker. Todos los derechos reservados.</p>
        </motion.footer>
    );
};

export default Footer;