// server.js

// Modules
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

// Démarrage du serveur
async function startServer() 
{
    try 
    {
        // Connexion à MongoDB
        await connectDB();
        console.log('Base de données connectée');

        // Lancement du serveur
        app.listen(PORT, () => 
        {
            console.log(`Serveur démarré sur http://localhost:${PORT}`);
        });
    } catch (error) 
    {
        console.error('Impossible de démarrer le serveur:', error.message);
        process.exit(1); // quitter le process en cas d'erreur
    }
}

// Exécution
startServer();
