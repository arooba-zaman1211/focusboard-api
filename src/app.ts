import express from 'express';
// Imports a TS type used for type checking 
import type{Express, Request, Response} from 'express'
import {pets} from './data/pets.js';
import type{Pet} from './data/pets.js'
import cors from 'cors'
import notFound from './middleware/not-found-middleware.js'

// Express tells TypeScript that app should be an Express application.
const app:Express = express();
app.use(cors())

// Request and Response used to make TS know what we expect
//  here to use req and res
app.get('/healthcheck', (req:Request, res:Response<Pet[]>): void => {
  res.json(pets)
});

app.get('/:id', (req: Request, res: Response<{ }>):void=>{
    const id = Number(req.params.id)
    const result = pets[id];
    res.json(result)
})

app.use(notFound)
export default app;