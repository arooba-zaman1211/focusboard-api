import express from 'express';
// Imports a TS type used for type checking 
import type{Express, Request, Response} from 'express'
import { petRouter } from './modules/router/pets/task.router.js';
import cors from 'cors'
import {notFound} from './middleware/not-found-middleware.js'
import taskManagementRouter from './modules/router/tasks/taskManagement.router.js'
import taskStatsRouter from './modules/router/tasks/taskStatistic.router.js';
import { requestLogger } from './middleware/request-logger-middleware.js';
import { errorHandler } from './middleware/error-handler.middleware.js';
// Express tells TypeScript that app should be an Express application.

// Here we created the server 
const app:Express = express();
// .use to attach middleware to application 
app.use(cors())
app.use(express.json());
app.use(requestLogger)

app.use('/pets', petRouter)
app.use("/api/tasks", taskStatsRouter);
app.use('/api/tasks', taskManagementRouter)

// middleware for wrong paths 
app.use(notFound)
// Centralized error handler (MUST be last!)
app.use(errorHandler);

export default app;