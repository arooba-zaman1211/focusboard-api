import type{Request, Response} from 'express'
import type { Pet } from '../../../data/pets/pets.js';
import { pets } from '../../../data/pets/pets.js';

/////////////////////// with :id param fetching or searching using id param ////////////////
type ErrorResponse= {
    'pet data': string
}

export const getPetById = (req: Request<{id : string}>, res: Response<Pet | ErrorResponse>):void=>{
    const id = Number(req.params.id)
    const result:Pet | undefined = pets[id];
    if(result === undefined){
        res.status(404).json({
            'pet data': 'No pet on this index found'
        })
        return;
    }
    res.json(result)
}

////////////////////// Using query parameter ///////////////
// we checked typeof string cause TS was causing issue cause 
// we did not confirm if it has the type we want 
  
// even if we define lets say minAge as number here it will still come from 
// url as string 
// Reflects the true shape of URL query strings
type PetQuery = {
    species?: string;
    adopted?: 'true' | 'false';
    minAge?: string;
    maxAge?: string;
};
export const getPetsByQuery = (req: Request<{}, {}, {}, PetQuery>, res: Response<Pet[]>): void => {
    // Autocomplete works here, and req.query.spcies (typo) gives a TS error
    const { species, adopted, minAge, maxAge } = req.query;

    let available: Pet[] = pets;

    if (typeof species === 'string') {
      available = available.filter(
        (pet) => pet.species.toLowerCase() === species.toLowerCase()
      );
    }

    if (adopted === 'true' || adopted === 'false') {
      const isAdopted = adopted === 'true';
      available = available.filter((pet) => pet.adopted === isAdopted);
    }

    if (typeof minAge === 'string' && !Number.isNaN(Number(minAge))) {
      available = available.filter((pet) => pet.age >= Number(minAge));
    }

    if (typeof maxAge === 'string' && !Number.isNaN(Number(maxAge))) {
      available = available.filter((pet) => pet.age <= Number(maxAge));
    }

    res.json(available);
}
