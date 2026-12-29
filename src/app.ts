import express from 'express';
// Imports a TS type used for type checking 
import type{Express, Request, Response} from 'express'
import { petRouter } from './modules/pets/task.router.js';
import cors from 'cors'
import {notFound} from './middleware/not-found-middleware.js'

// Express tells TypeScript that app should be an Express application.
/////////////////// Here we created the server ///////////////////
const app:Express = express();
// add new path : http://localhost:3000/pets/?species=dog&adopted=false&minAge=1&maxAge=5
app.use('/pets', petRouter)
////////////////// .use to attach middleware to application ///////////
app.use(cors())

/////////////////// middleware for wrong paths //////////////////
app.use(notFound)
export default app;