require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config/config');
const { sequelize } = require('./models');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger/swagger.json');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
// app.use(morgan('dev'));

// routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/v1', routes);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

// Error handler
app.use(errorHandler);

// start server + db sync
const PORT = config.port || 3000;

app.listen(PORT, async () => {
    try {
        await sequelize.authenticate();
        console.log('DB connected');
        // For development you can use sync({ alter: true })
        await sequelize.sync({ alter: true }); // WARNING: use migrations in prod
        console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
        console.log(`Server running on port ${PORT}`);
    } catch (err) {
        console.error('Unable to start server:', err);
        process.exit(1);
    }
});
