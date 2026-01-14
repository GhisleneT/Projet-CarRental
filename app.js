const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Autoriser CORS (pour Postman et front local)
app.use(cors());

// Parser le JSON du body (obligatoire pour POST/PUT/PATCH)
app.use(express.json());

// Gestion des erreurs JSON mal formé
app.use((err, req, res, next) => 
{
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) 
    {
        console.error('JSON mal formé:', err.message);
        return res.status(400).json({ error: 'JSON mal formé' });
    }
    next();
});

// Routes API
app.use('/api/cars', require('./routes/cars'));
app.use('/api/brands', require('./routes/brands'));

// Fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Page d'accueil
app.get('/', (req, res) => 
{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route test
app.get('/test', (req, res) => 
{
    res.send('Route test fonctionne !');
});

// Export
module.exports = app;
