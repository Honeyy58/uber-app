require('dotenv').config(); // ✅ must be first line
const http = require('http');
const app = require('./app');
const { initializeSocket } = require('./socket');
const connectToDb = require('./db/db');

connectToDb();

const basePort = parseInt(process.env.PORT) || 9000; // ✅ define basePort

startServer(basePort); // ✅ only one server start

function startServer(port) {
    const server = http.createServer(app);
    initializeSocket(server);

    server.on('error', (error) => handleServerError(error, port));
    server.on('listening', () => {
        console.log(`Server is running on port ${port}`);
    });

    server.listen(port);
}

function handleServerError(error, port) {
    if (error.syscall !== 'listen') {
        throw error;
    }

    const bind = typeof port === 'string'
        ? `Pipe ${port}`
        : `Port ${port}`;

    switch (error.code) {
        case 'EACCES':
            console.error(`${bind} requires elevated privileges.`);
            process.exit(1);
            break;
        case 'EADDRINUSE': {
            const nextPort = port + 1;
            if (nextPort <= basePort + 5) { // ✅ basePort now defined
                console.warn(`${bind} is already in use. Trying port ${nextPort}...`);
                startServer(nextPort);
            } else {
                console.error(`No fallback port available. Stop the running process or change PORT in .env.`);
                process.exit(1);
            }
            break;
        }
        default:
            throw error;
    }
}