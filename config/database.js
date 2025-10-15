const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Configurar opções do Mongoose para MongoDB Atlas
        const options = {
            serverApi: {
                version: '1',
                strict: true,
                deprecationErrors: true,
            }
        };

        const conn = await mongoose.connect(process.env.MONGODB_URI, options);

        console.log(` MongoDB Atlas conectado: ${conn.connection.host}`);
        console.log(` Database: ${conn.connection.name}`);
        console.log(` Cluster: ${conn.connection.host.split('.')[0]}\n`);
        
        // Event listeners para monitorar a conexão
        mongoose.connection.on('error', (err) => {
            console.error(' Erro na conexão MongoDB:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn(' MongoDB desconectado');
        });

        mongoose.connection.on('reconnected', () => {
            console.log(' MongoDB reconectado');
        });

    } catch (error) {
        console.error(' Erro ao conectar ao MongoDB:', error.message);
        console.error('\n Verifique se:');
        console.error('  1. Você substituiu <db_password> pela senha real no .env');
        console.error('  2. Seu IP está liberado no MongoDB Atlas (Network Access)');
        console.error('  3. A string de conexão está correta');
        console.error('  4. O usuário tem permissões no database\n');
        process.exit(1);
    }
};

module.exports = connectDB;
