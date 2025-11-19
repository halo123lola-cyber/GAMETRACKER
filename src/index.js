import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';

// Importa tus estilos globales aquí
import './styles/_variables.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/buttons.css';
import './styles/forms.css';
import './styles/navbar.css';
import './styles/footer.css';
import './styles/game-card.css';
import './styles/modal.css';
import './styles/review-card.css';
import './styles/stats-card.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <Router>
            <App />
        </Router>
    </React.StrictMode>
);