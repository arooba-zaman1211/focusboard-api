import express from 'express'
import type{Router} from 'express'
import { getPetById, getPetsByQuery } from '../../controller/pets/task.controller.js'
import { validateNumericId, pleaseAuth} from '../../../middleware/not-found-middleware.js'

export const petRouter: Router = express.Router()

petRouter.get('/:id',validateNumericId, pleaseAuth, getPetById)    
petRouter.get('/', getPetsByQuery);
    