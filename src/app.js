import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import transactions from './routes/transactions.js';
import summary from './routes/summary.js';
import { swaggerSpec, swaggerUi } from './swagger.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/transactions', transactions);
app.use('/summary', summary);

app.get('/', (req, res) => res.json({ ok: true, name: 'finance-api' }));

export default app;
