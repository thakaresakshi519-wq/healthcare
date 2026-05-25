import app from './app';
import sequelize from './config/database';

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL database connected successfully.');

        // Sync models
        await sequelize.sync({ alter: true });
        console.log('Database models synchronized.');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start the server:', error);
    }
}

startServer();
