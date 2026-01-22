import express, { Express } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { Store, Product } from './database/index';
import router from './routers';
import bodyParser from 'body-parser';
import * as swaggerDocument from './swagger.json';

const app: Express = express();
app.set('models', { Store, Product });

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

app.use(bodyParser.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument as swaggerUi.JsonObject));

app.use(router);

export default app;
