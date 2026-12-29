export type Pet = {
    id : number,
    name: string,
    species: string,
    breed: string,
    adopted: boolean,
    age: number,
    intakeDate: Date,
    adoptedDate?: Date,
    medicalRecord : {
        vaccinations: string[],
        weightKg : number,
        microchipId: string | null
    },
    photo : string,

    
}

export const pets: Pet[] = [
    {
        id: 1,
        name: "Bella",
        species: "Dog",
        breed: "Border Collie",
        age: 3,
        adopted: false,
        intakeDate: new Date("2024-06-15"),
        medicalRecord: {
            vaccinations: ["Rabies", "Distemper", "Parvovirus"],
            weightKg: 18.4,
            microchipId: null
        },
        photo: "bella-border-collie.jpg"
    },
    {
        id: 2,
        name: "Simba",
        species: "Cat",
        breed: "Persian",
        age: 5,
        adopted: true,
        intakeDate: new Date("2024-03-10"),
        medicalRecord: {
            vaccinations: ["Rabies", "FVRCP"],
            weightKg: 4.8,
            microchipId: "MC-10245"
        },
        photo: "simba-persian.jpg"
    },
    {
        id: 3,
        name: "Rocky",
        species: "Dog",
        breed: "German Shepherd",
        age: 2,
        adopted: false,
        intakeDate: new Date("2025-01-20"),
        medicalRecord: {
            vaccinations: ["Rabies", "Distemper"],
            weightKg: 28.5,
            microchipId: "MC-10246"
        },
        photo: "rocky-german-shepherd.jpg"
    },
    {
        id: 4,
        name: "Luna",
        species: "Cat",
        breed: "Siamese",
        age: 1,
        adopted: false,
        intakeDate: new Date("2025-04-12"),
        medicalRecord: {
            vaccinations: ["Rabies", "FVRCP", "FeLV"],
            weightKg: 3.2,
            microchipId: null
        },
        photo: "luna-siamese.jpg"
    },
    {
        id: 5,
        name: "Charlie",
        species: "Dog",
        breed: "Golden Retriever",
        age: 4,
        adopted: true,
        intakeDate: new Date("2024-08-05"),
        medicalRecord: {
            vaccinations: ["Rabies", "Distemper", "Parvovirus"],
            weightKg: 25.7,
            microchipId: "MC-10247"
        },
        photo: "charlie-golden-retriever.jpg"
    }
];
   


