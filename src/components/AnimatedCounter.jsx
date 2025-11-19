import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to, duration = 1.5, suffix = '' }) => {
    const [startAnimation, setStartAnimation] = useState(false);
    const nodeRef = useRef(null);

    // Usa Intersection Observer para iniciar la animación cuando el componente sea visible
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setStartAnimation(true);
                        observer.disconnect(); // Desconectar una vez que se ha visto
                    }
                });
            },
            {
                threshold: 0.5, // 50% del componente visible
            }
        );

        if (nodeRef.current) {
            observer.observe(nodeRef.current);
        }

        return () => {
            if (nodeRef.current && observer) {
                observer.unobserve(nodeRef.current);
            }
        };
    }, []);

    const spring = useSpring(from, { mass: 0.8, stiffness: 75, damping: 20 });
    const display = useTransform(spring, (latest) =>
        startAnimation ? Math.round(latest).toLocaleString() : from.toLocaleString()
    );

    useEffect(() => {
        if (startAnimation) {
            spring.set(to);
        }
    }, [startAnimation, spring, to]);

    return (
        <motion.span ref={nodeRef} className="animated-counter">
            {display}
            {suffix}
        </motion.span>
    );
};

export default AnimatedCounter;